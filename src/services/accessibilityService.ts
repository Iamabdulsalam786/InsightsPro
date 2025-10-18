export interface AccessibilitySettings {
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
  screenReader: boolean;
  keyboardNavigation: boolean;
  focusVisible: boolean;
  colorBlindSupport: boolean;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
}

export interface AccessibilityFeatures {
  skipLinks: boolean;
  landmarks: boolean;
  headings: boolean;
  altText: boolean;
  ariaLabels: boolean;
  keyboardShortcuts: boolean;
  voiceNavigation: boolean;
}

class AccessibilityService {
  private settings: AccessibilitySettings = {
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    screenReader: false,
    keyboardNavigation: true,
    focusVisible: true,
    colorBlindSupport: false,
    fontSize: 16,
    lineHeight: 1.5,
    letterSpacing: 0
  };

  private features: AccessibilityFeatures = {
    skipLinks: true,
    landmarks: true,
    headings: true,
    altText: true,
    ariaLabels: true,
    keyboardShortcuts: true,
    voiceNavigation: false
  };

  private keyboardShortcuts: Map<string, () => void> = new Map();
  private focusableElements: HTMLElement[] = [];
  private currentFocusIndex = 0;

  constructor() {
    this.initializeAccessibility();
    this.setupKeyboardShortcuts();
    this.detectScreenReader();
    this.setupFocusManagement();
  }

  private initializeAccessibility(): void {
    // Load saved settings
    this.loadSettings();
    
    // Apply initial settings
    this.applySettings();
    
    // Setup media query listeners
    this.setupMediaQueryListeners();
  }

  private loadSettings(): void {
    try {
      const saved = localStorage.getItem('insightpro-accessibility');
      if (saved) {
        this.settings = { ...this.settings, ...JSON.parse(saved) };
      }
    } catch (error) {
      console.error('Failed to load accessibility settings:', error);
    }
  }

  private saveSettings(): void {
    try {
      localStorage.setItem('insightpro-accessibility', JSON.stringify(this.settings));
    } catch (error) {
      console.error('Failed to save accessibility settings:', error);
    }
  }

  private applySettings(): void {
    const root = document.documentElement;
    
    // Apply CSS custom properties
    root.style.setProperty('--accessibility-font-size', `${this.settings.fontSize}px`);
    root.style.setProperty('--accessibility-line-height', this.settings.lineHeight.toString());
    root.style.setProperty('--accessibility-letter-spacing', `${this.settings.letterSpacing}px`);
    
    // Apply classes
    if (this.settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    if (this.settings.largeText) {
      root.classList.add('large-text');
    } else {
      root.classList.remove('large-text');
    }
    
    if (this.settings.reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
    
    if (this.settings.colorBlindSupport) {
      root.classList.add('colorblind-support');
    } else {
      root.classList.remove('colorblind-support');
    }
  }

  private setupMediaQueryListeners(): void {
    // Listen for system preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersHighContrast = window.matchMedia('(prefers-contrast: high)');
    const prefersLargeText = window.matchMedia('(prefers-reduced-data: no-preference)');
    
    prefersReducedMotion.addEventListener('change', (e) => {
      this.settings.reducedMotion = e.matches;
      this.applySettings();
    });
    
    prefersHighContrast.addEventListener('change', (e) => {
      this.settings.highContrast = e.matches;
      this.applySettings();
    });
  }

  private detectScreenReader(): void {
    // Detect screen reader usage
    const screenReader = navigator.userAgent.includes('NVDA') || 
                        navigator.userAgent.includes('JAWS') || 
                        navigator.userAgent.includes('VoiceOver');
    
    this.settings.screenReader = screenReader;
  }

  private setupKeyboardShortcuts(): void {
    document.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) {
        const shortcut = `${e.altKey ? 'alt' : ''}${e.ctrlKey ? 'ctrl' : ''}${e.metaKey ? 'meta' : ''}+${e.key}`;
        const handler = this.keyboardShortcuts.get(shortcut);
        if (handler) {
          e.preventDefault();
          handler();
        }
      }
    });
  }

  private setupFocusManagement(): void {
    // Track focusable elements
    this.updateFocusableElements();
    
    // Handle tab navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' && this.settings.keyboardNavigation) {
        this.handleTabNavigation(e);
      }
    });
  }

  private updateFocusableElements(): void {
    this.focusableElements = Array.from(
      document.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ) as HTMLElement[];
  }

  private handleTabNavigation(e: KeyboardEvent): void {
    if (e.shiftKey) {
      // Shift + Tab (backward)
      this.currentFocusIndex = Math.max(0, this.currentFocusIndex - 1);
    } else {
      // Tab (forward)
      this.currentFocusIndex = Math.min(this.focusableElements.length - 1, this.currentFocusIndex + 1);
    }
    
    if (this.focusableElements[this.currentFocusIndex]) {
      this.focusableElements[this.currentFocusIndex].focus();
    }
  }

  public updateSettings(updates: Partial<AccessibilitySettings>): void {
    this.settings = { ...this.settings, ...updates };
    this.applySettings();
    this.saveSettings();
  }

  public getSettings(): AccessibilitySettings {
    return { ...this.settings };
  }

  public getFeatures(): AccessibilityFeatures {
    return { ...this.features };
  }

  public addKeyboardShortcut(shortcut: string, handler: () => void): void {
    this.keyboardShortcuts.set(shortcut, handler);
  }

  public removeKeyboardShortcut(shortcut: string): void {
    this.keyboardShortcuts.delete(shortcut);
  }

  public announceToScreenReader(message: string): void {
    if (this.settings.screenReader) {
      const announcement = document.createElement('div');
      announcement.setAttribute('aria-live', 'polite');
      announcement.setAttribute('aria-atomic', 'true');
      announcement.className = 'sr-only';
      announcement.textContent = message;
      
      document.body.appendChild(announcement);
      
      setTimeout(() => {
        document.body.removeChild(announcement);
      }, 1000);
    }
  }

  public addSkipLink(text: string, target: string): void {
    if (this.features.skipLinks) {
      const skipLink = document.createElement('a');
      skipLink.href = target;
      skipLink.textContent = text;
      skipLink.className = 'skip-link';
      skipLink.setAttribute('tabindex', '1');
      
      document.body.insertBefore(skipLink, document.body.firstChild);
    }
  }

  public addLandmark(role: string, label: string): void {
    if (this.features.landmarks) {
      const landmark = document.createElement('div');
      landmark.setAttribute('role', role);
      landmark.setAttribute('aria-label', label);
      landmark.className = 'landmark';
    }
  }

  public addHeading(level: number, text: string, id?: string): HTMLElement {
    if (this.features.headings) {
      const heading = document.createElement(`h${level}`);
      heading.textContent = text;
      if (id) {
        heading.id = id;
      }
      return heading;
    }
    return document.createElement('div');
  }

  public addAltText(element: HTMLElement, altText: string): void {
    if (this.features.altText) {
      element.setAttribute('alt', altText);
      element.setAttribute('aria-label', altText);
    }
  }

  public addAriaLabel(element: HTMLElement, label: string): void {
    if (this.features.ariaLabels) {
      element.setAttribute('aria-label', label);
    }
  }

  public addAriaDescribedBy(element: HTMLElement, description: string): void {
    const descId = `desc-${Date.now()}`;
    const descElement = document.createElement('div');
    descElement.id = descId;
    descElement.textContent = description;
    descElement.className = 'sr-only';
    
    element.setAttribute('aria-describedby', descId);
    element.parentNode?.insertBefore(descElement, element.nextSibling);
  }

  public setupFocusTrap(container: HTMLElement): () => void {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
    
    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };
    
    container.addEventListener('keydown', handleTabKey);
    
    return () => {
      container.removeEventListener('keydown', handleTabKey);
    };
  }

  public getAccessibilityReport(): {
    score: number;
    issues: string[];
    recommendations: string[];
  } {
    const issues: string[] = [];
    const recommendations: string[] = [];
    let score = 100;

    // Check for missing alt text
    const images = document.querySelectorAll('img');
    const imagesWithoutAlt = Array.from(images).filter(img => !img.getAttribute('alt'));
    if (imagesWithoutAlt.length > 0) {
      issues.push(`${imagesWithoutAlt.length} images missing alt text`);
      score -= 10;
      recommendations.push('Add alt text to all images');
    }

    // Check for missing headings
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    if (headings.length === 0) {
      issues.push('No headings found');
      score -= 15;
      recommendations.push('Add proper heading structure');
    }

    // Check for missing landmarks
    const landmarks = document.querySelectorAll('[role="main"], [role="navigation"], [role="banner"], [role="contentinfo"]');
    if (landmarks.length === 0) {
      issues.push('No landmarks found');
      score -= 10;
      recommendations.push('Add ARIA landmarks for navigation');
    }

    // Check for color contrast
    if (!this.settings.highContrast) {
      recommendations.push('Consider enabling high contrast mode for better visibility');
    }

    // Check for keyboard navigation
    if (!this.settings.keyboardNavigation) {
      issues.push('Keyboard navigation disabled');
      score -= 20;
      recommendations.push('Enable keyboard navigation for better accessibility');
    }

    return {
      score: Math.max(0, score),
      issues,
      recommendations
    };
  }

  public resetToDefaults(): void {
    this.settings = {
      highContrast: false,
      largeText: false,
      reducedMotion: false,
      screenReader: false,
      keyboardNavigation: true,
      focusVisible: true,
      colorBlindSupport: false,
      fontSize: 16,
      lineHeight: 1.5,
      letterSpacing: 0
    };
    
    this.applySettings();
    this.saveSettings();
  }
}

// Create singleton instance
const accessibilityService = new AccessibilityService();

export default accessibilityService;
