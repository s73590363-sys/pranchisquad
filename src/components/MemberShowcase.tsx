const members = [
  { name: "Arjun", initials: "AR", color: "from-primary to-blue-500" },
  { name: "Priya", initials: "PR", color: "from-pink-500 to-primary" },
  { name: "Rahul", initials: "RA", color: "from-accent to-orange-500" },
  { name: "Sneha", initials: "SN", color: "from-green-500 to-teal-500" },
  { name: "Vikram", initials: "VK", color: "from-primary to-purple-400" },
  { name: "Ananya", initials: "AN", color: "from-rose-500 to-pink-500" },
  { name: "Dev", initials: "DV", color: "from-blue-500 to-cyan-500" },
  { name: "Kavya", initials: "KV", color: "from-accent to-yellow-500" },
  { name: "Rohan", initials: "RO", color: "from-indigo-500 to-primary" },
  { name: "Meera", initials: "ME", color: "from-pink-400 to-rose-500" },
  { name: "Aditya", initials: "AD", color: "from-teal-500 to-green-500" },
  { name: "Nisha", initials: "NI", color: "from-primary to-indigo-500" },
];

const MemberShowcase = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-body text-sm font-medium tracking-widest uppercase">The Squad</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-foreground">
            Meet Alpha Squad
          </h2>
          <p className="text-muted-foreground mt-4 font-body">The people who made college unforgettable.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-3xl mx-auto">
          {members.map((member, i) => (
            <div
              key={member.name}
              className="flex flex-col items-center group cursor-pointer"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-foreground font-display font-bold text-lg sm:text-xl group-hover:scale-110 transition-transform duration-300 ring-2 ring-border group-hover:ring-primary/50`}>
                {member.initials}
              </div>
              <span className="mt-2 text-xs sm:text-sm text-muted-foreground group-hover:text-foreground transition-colors font-body">
                {member.name}
              </span>
            </div>
          ))}
          {/* Join placeholder */}
          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center text-muted-foreground group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
              <span className="text-2xl">+</span>
            </div>
            <span className="mt-2 text-xs sm:text-sm text-muted-foreground font-body">Join Us</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemberShowcase;
