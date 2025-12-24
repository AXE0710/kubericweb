import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function KubericJewellersPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/20 backdrop-blur-md bg-background/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <span className="text-lg sm:text-xl font-serif font-semibold text-primary tracking-widest">KUBERIC</span>
          <a href="#download" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Download
          </a>
        </div>
      </header>

      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/diamond-engagement-rings-on-velvet-luxury-jewelry-.jpg"
            alt="Exquisite Kuberic Jewelry"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto py-32">
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-primary mb-4 sm:mb-6 tracking-wider">
            KUBERIC
          </h1>
          <p className="font-serif text-xl sm:text-2xl md:text-3xl text-foreground/90 mb-6 sm:mb-8 tracking-wide">
            Jewellers
          </p>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 sm:mb-16 leading-relaxed">
            Discover exquisite jewelry crafted with precision and elegance. Browse thousands of stunning pieces and shop
            directly through our mobile app.
          </p>

          <div id="download" className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="/kuberic.apk" download className="w-full sm:w-auto">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base sm:text-lg px-8 sm:px-12 py-6 w-full sm:w-auto"
              >
                Download for Android
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-muted-foreground/40 text-foreground hover:bg-muted text-base sm:text-lg px-8 sm:px-12 py-6 bg-transparent w-full sm:w-auto"
              disabled
            >
              iOS Coming Soon
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-8">Available now on Android</p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-background border-t border-border/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-wide">
              Collections
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">Explore our curated jewelry collections</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            <div className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-card border border-border/20">
                <img
                  src="/elegant-gold-necklace-pendant-on-white-background-.jpg"
                  alt="Necklaces"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-foreground mb-1">Necklaces</h3>
              <p className="text-sm text-muted-foreground">1,200+ designs</p>
            </div>

            <div className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-card border border-border/20">
                <img
                  src="/wedding-engagement-diamond-ring-on-velvet-cushion-.jpg"
                  alt="Rings"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-foreground mb-1">Rings</h3>
              <p className="text-sm text-muted-foreground">2,400+ designs</p>
            </div>

            <div className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-card border border-border/20">
                <img
                  src="/gold-bracelet-bangle-on-marble-surface-luxury-jewe.jpg"
                  alt="Bracelets"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-foreground mb-1">Bracelets</h3>
              <p className="text-sm text-muted-foreground">800+ designs</p>
            </div>

            <div className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-card border border-border/20">
                <img
                  src="/diamond-earrings-studs-on-black-background-luxury-.jpg"
                  alt="Earrings"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-foreground mb-1">Earrings</h3>
              <p className="text-sm text-muted-foreground">1,600+ designs</p>
            </div>
          </div>
        </div>
      </section>




      <section className="py-16 sm:py-24 bg-card relative overflow-hidden border-t border-border/20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/30 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 tracking-wide">
            Shop Exquisite Jewelry Today
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Download the Kuberic app and get instant access to our entire collection of over 5,000 stunning jewelry
            pieces
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="/kuberic.apk" download className="w-full sm:w-auto">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base sm:text-lg px-8 sm:px-12 py-6 w-full sm:w-auto"
              >
                Download for Android
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-muted-foreground/30 text-foreground hover:bg-muted text-base sm:text-lg px-8 sm:px-12 py-6 bg-transparent w-full sm:w-auto"
              disabled
            >
              iOS Coming Soon
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-8">Available now on Android. Browse and shop instantly.</p>
        </div>
      </section>

    
    </div>
  )
}
