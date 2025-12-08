export default function HeroSection() {
  return (
    <section className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/20 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-sm font-medium text-primary">Premium Social Networking</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight text-balance mb-6">
              Meaningful <span className="text-primary">Hookups</span> Await
            </h1>
            <p className="text-xl text-muted-foreground text-balance mb-8">
              Get connected to rich sugarmummies, horny escorts in your area for hookups. Look no further. Everything brought to your laps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-primary hover:bg-accent text-primary-foreground font-medium rounded-lg transition-colors">
                Explore Sugarmummies
              </button>
              <button className="px-8 py-3 border border-border hover:border-primary text-foreground font-medium rounded-lg transition-colors">
                Learn More
              </button>
            </div>
          </div>
          <div className="relative h-96 sm:h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
            <img src="/elegant-luxury-lounge-sophisticated-people-network.jpg" alt="Wamamaz community" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
