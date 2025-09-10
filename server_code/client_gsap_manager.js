// Client-side JavaScript that uses the Python proxy functions
// This would be injected into your Anvil forms

class GSAPManager {
    constructor() {
        this.gsapLoaded = false;
        this.loadGSAP();
    }
    
    async loadGSAP() {
        if (this.gsapLoaded) return;
        
        try {
            // Use Python proxy to get GSAP URL from Data Files
            const gsapUrl = await anvil.server.call('get_gsap_library_url');
            
            // Load GSAP dynamically
            const script = document.createElement('script');
            script.src = gsapUrl;
            script.onload = () => {
                this.gsapLoaded = true;
                console.log('GSAP loaded successfully');
            };
            document.head.appendChild(script);
        } catch (error) {
            console.error('Failed to load GSAP:', error);
        }
    }
    
    async executeAnimation(animationConfig) {
        // Wait for GSAP to load
        while (!this.gsapLoaded) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        
        // Execute the animation based on server-validated config
        switch (animationConfig.type) {
            case 'fade_in':
                return gsap.fromTo(animationConfig.target, 
                    { opacity: 0 }, 
                    { 
                        opacity: 1, 
                        duration: animationConfig.duration,
                        delay: animationConfig.delay,
                        ease: animationConfig.ease
                    }
                );
                
            case 'timeline':
                const tl = gsap.timeline();
                animationConfig.animations.forEach(anim => {
                    tl.add(this.executeAnimation(anim), anim.delay);
                });
                return tl;
        }
    }
    
    // Convenience methods that use Python proxies
    async fadeIn(elementId, duration = 1.0, delay = 0) {
        const config = await anvil.server.call('create_fade_in_animation', 
            elementId, duration, delay);
        return this.executeAnimation(config);
    }
    
    async playPreset(presetName) {
        const presets = await anvil.server.call('get_animation_presets');
        const config = presets[presetName];
        if (!config) throw new Error(`Preset '${presetName}' not found`);
        return this.executeAnimation(config);
    }
}

// Usage example:
const gsapManager = new GSAPManager();

// Later in your form code:
// await gsapManager.fadeIn('#my-element', 1.5, 0.5);
// await gsapManager.playPreset('hero_entrance');
