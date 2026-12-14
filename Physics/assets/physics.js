const chapters = [
  {
    id: "physical-quantities",
    category: "Foundations",
    title: "Physical quantities, units & scalars",
    level: "Core / AS / A-level",
    summary:
      "Build the language of physics: SI quantities, dimensions, vectors, and the units used throughout the course.",
    formulas: [
      ["Density", "ρ = m / V", "ρ density (kg m⁻³); m mass (kg); V volume (m³)."],
      ["Mean speed", "speed = total distance / total time", "Speed is scalar: it has magnitude but no direction."],
      ["Mean velocity", "v = displacement / time", "Velocity is a vector; its sign indicates direction along the chosen axis."],
      ["Vector components", "Aₓ = A cos θ   ·   Aᵧ = A sin θ", "θ is measured from the positive x-axis; choose and keep a sign convention."],
      ["Resultant of perpendicular vectors", "R = √(Aₓ² + Aᵧ²)", "Applies when the two components are at right angles."],
    ],
  },
  {
    id: "measurement-uncertainty",
    category: "Foundations",
    title: "Measurement & uncertainty",
    level: "Core / AS / A-level",
    summary:
      "Record measurements with sensible precision and combine uncertainties consistently.",
    formulas: [
      ["Percentage uncertainty", "% uncertainty = (absolute uncertainty / measured value) × 100%", "State uncertainty to one significant figure and round the value to the same place."],
      ["Repeated measurements", "mean = (x₁ + x₂ + … + xₙ) / n", "For repeats, a common estimate of absolute uncertainty is half the range."],
      ["Addition or subtraction", "Δq ≈ Δa + Δb", "For q = a ± b, add absolute uncertainties."],
      ["Multiplication or division", "%Δq ≈ %Δa + %Δb", "For q = ab or a/b, add percentage or fractional uncertainties."],
      ["Power relationship", "if q = aⁿ, then %Δq ≈ |n| × %Δa", "This is an approximate propagation rule for small independent uncertainties."],
    ],
  },
  {
    id: "kinematics",
    category: "Mechanics",
    title: "Motion in a straight line",
    level: "Core / AS / A-level",
    summary:
      "Describe displacement, velocity, and acceleration, and interpret gradient and area on motion graphs.",
    formulas: [
      ["Acceleration", "a = (v − u) / t", "u initial velocity; v final velocity; t elapsed time."],
      ["First equation of motion", "v = u + at", "For constant acceleration."],
      ["Displacement", "s = ut + ½at²", "For constant acceleration."],
      ["Velocity–displacement relation", "v² = u² + 2as", "For constant acceleration; useful when time is unknown."],
      ["Mean velocity", "s = ½(u + v)t", "For constant acceleration; s is displacement."],
      ["Calculus definitions", "v = ds/dt   ·   a = dv/dt", "s displacement (m); t time (s); v velocity (m s⁻¹); a acceleration (m s⁻²).", "Instantaneous derivatives.", "A-level"],
    ],
  },
  {
    id: "projectile-motion",
    category: "Mechanics",
    title: "Projectile motion",
    level: "Core / AS / A-level",
    summary:
      "Split a launch into independent horizontal and vertical motions; air resistance is neglected.",
    formulas: [
      ["Horizontal displacement", "x = (u cos θ)t", "Horizontal acceleration is zero when air resistance is ignored."],
      ["Vertical displacement", "y = (u sin θ)t − ½gt²", "Take upward as positive; g is the magnitude of gravitational acceleration."],
      ["Time to return to launch height", "T = 2u sin θ / g", "Only when landing height equals launch height."],
      ["Horizontal range", "R = u² sin(2θ) / g", "For level launch and landing with negligible air resistance."],
      ["Vertical velocity", "vᵧ = u sin θ − gt", "At the highest point, vᵧ = 0; horizontal velocity remains unchanged."],
    ],
  },
  {
    id: "forces-momentum",
    category: "Mechanics",
    title: "Forces, Newton’s laws & momentum",
    level: "Core / AS / A-level",
    summary:
      "Connect resultant force to changes in motion, and use momentum conservation for interactions.",
    formulas: [
      ["Newton’s second law", "ΣF = ma", "The resultant force ΣF and acceleration a point in the same direction."],
      ["Weight", "W = mg", "Near Earth’s surface; g ≈ 9.81 m s⁻²."],
      ["Linear momentum", "p = mv", "Momentum is a vector, measured in kg m s⁻¹."],
      ["Impulse", "J = FΔt = Δp", "For constant force; impulse equals change in momentum."],
      ["Force from changing momentum", "F = Δp / Δt", "More generally, resultant force is the rate of change of momentum."],
      ["Conservation of momentum", "Σp before = Σp after", "For an isolated system with negligible external resultant impulse."],
    ],
  },
  {
    id: "moments-equilibrium",
    category: "Mechanics",
    title: "Moments & equilibrium",
    level: "Core / AS / A-level",
    summary:
      "Use turning effects and force balance to solve statics problems.",
    formulas: [
      ["Moment of a force", "τ = Fd⊥", "d⊥ is the perpendicular distance from the pivot to the force’s line of action."],
      ["Rotational equilibrium", "Στ clockwise = Στ anticlockwise", "Take moments about a convenient pivot."],
      ["Translational equilibrium", "ΣFₓ = 0   ·   ΣFᵧ = 0", "An object in equilibrium has zero resultant force in every direction."],
      ["Hooke’s law", "F = kx", "Within the limit of proportionality; k is spring constant and x extension."],
      ["Elastic energy in a spring", "E = ½kx²", "Energy stored for a spring that obeys Hooke’s law."],
    ],
  },
  {
    id: "work-energy-power",
    category: "Mechanics",
    title: "Work, energy & power",
    level: "Core / AS / A-level",
    summary:
      "Track energy transfers and relate work done to forces and power.",
    formulas: [
      ["Work done by a constant force", "W = Fs cos θ", "θ is the angle between force and displacement."],
      ["Kinetic energy", "Eₖ = ½mv²", "Classical expression; valid when speeds are much less than the speed of light."],
      ["Gravitational potential energy", "ΔEₚ = mgΔh", "Near Earth’s surface, where g is approximately constant."],
      ["Power", "P = W / t = ΔE / t", "Power is the rate of energy transfer."],
      ["Power at constant speed", "P = Fv", "When force is parallel to velocity."],
      ["Efficiency", "η = (useful output / total input) × 100%", "Use energy, work, or power consistently in numerator and denominator."],
    ],
  },
  {
    id: "materials",
    category: "Mechanics",
    title: "Materials & elasticity",
    level: "Core / AS / A-level",
    summary:
      "Describe deformation using stress, strain, elastic constants, and stored energy.",
    formulas: [
      ["Tensile stress", "σ = F / A", "F applied force (N); A cross-sectional area (m²); unit Pa."],
      ["Tensile strain", "ε = ΔL / L", "Extension ΔL divided by original length L; dimensionless."],
      ["Young modulus", "E = stress / strain = FL / (AΔL)", "For a uniform sample in its linear elastic region."],
      ["Elastic potential energy", "Eₑ = ½FΔL", "Area under a straight-line force–extension graph from zero."],
      ["Breaking stress", "σbreaking = Fbreaking / A", "Failure stress depends on material and sample conditions."],
    ],
  },
  {
    id: "circular-motion",
    category: "Mechanics",
    title: "Circular motion",
    level: "A-level",
    summary:
      "A changing direction means acceleration—even when speed around the circle is constant.",
    formulas: [
      ["Angular speed", "ω = Δθ / Δt", "θ is angular displacement in radians; ω is in rad s⁻¹."],
      ["Linear and angular speed", "v = rω", "r is the radius of the circular path."],
      ["Centripetal acceleration", "a = v² / r = rω²", "Directed toward the centre of the circle."],
      ["Centripetal force", "F = mv² / r = mrω²", "This is the resultant inward force, not a new type of force."],
      ["Period and frequency", "T = 1 / f = 2π / ω", "T is time per revolution; f is revolutions per second."],
    ],
  },
  {
    id: "gravitation",
    category: "Mechanics",
    title: "Gravitational fields & orbits",
    level: "A-level",
    summary:
      "Model gravity as an inverse-square field and describe circular orbits.",
    formulas: [
      ["Newton’s law of gravitation", "F = GMm / r²", "For point masses or spherically symmetric bodies separated by centre distance r."],
      ["Gravitational field strength", "g = F / m = GM / r²", "Field strength is force per unit mass."],
      ["Gravitational potential", "Vg = −GM / r", "Zero potential is defined at infinity."],
      ["Gravitational potential energy", "Eₚ = −GMm / r", "For two masses; zero energy is defined at infinite separation."],
      ["Circular orbital speed", "v = √(GM / r)", "For a circular orbit around mass M; r is measured from its centre."],
      ["Kepler’s third law", "T² = 4π²r³ / (GM)", "For a circular orbit around a dominant mass M."],
    ],
  },
  {
    id: "fluids-pressure",
    category: "Matter & thermal",
    title: "Pressure, fluids & flow",
    level: "Core / AS / A-level",
    summary:
      "Understand pressure in solids and fluids, buoyancy, and ideal steady-flow models.",
    formulas: [
      ["Pressure", "p = F / A", "Normal force per unit area; unit Pa = N m⁻²."],
      ["Pressure difference in a liquid", "Δp = ρgΔh", "For a stationary liquid of uniform density."],
      ["Upthrust", "U = ρfluid g Vdisplaced", "Archimedes’ principle: upthrust equals the weight of displaced fluid."],
      ["Continuity equation", "A₁v₁ = A₂v₂", "For steady incompressible flow through a pipe."],
      ["Bernoulli equation", "p + ½ρv² + ρgh = constant", "Along a streamline for steady, incompressible, non-viscous flow."],
    ],
  },
  {
    id: "thermal-physics",
    category: "Matter & thermal",
    title: "Thermal properties of matter",
    level: "Core / AS / A-level",
    summary:
      "Calculate energy transfer during temperature change and changes of state.",
    formulas: [
      ["Heating without a change of state", "Q = mcΔT", "c is specific heat capacity in J kg⁻¹ K⁻¹."],
      ["Change of state", "Q = mL", "L is specific latent heat in J kg⁻¹; temperature stays constant during the ideal phase change."],
      ["Temperature conversion", "T(K) = θ(°C) + 273.15", "Temperature differences have the same numerical size in K and °C."],
      ["Thermal expansion", "ΔL = αL₀ΔT", "Linear expansion for small temperature changes and constant α."],
      ["First law of thermodynamics", "ΔU = Q − W", "Here W is work done by the system; check the sign convention used in your course."],
    ],
  },
  {
    id: "ideal-gases",
    category: "Matter & thermal",
    title: "Ideal gases & kinetic theory",
    level: "Core / AS / A-level",
    summary:
      "Relate gas pressure, volume, temperature, and the motion of microscopic particles.",
    formulas: [
      ["Ideal gas equation", "pV = nRT", "n moles; R = 8.31 J mol⁻¹ K⁻¹; use absolute temperature."],
      ["Molecular form", "pV = NkBT", "N particles; kB = 1.38 × 10⁻²³ J K⁻¹."],
      ["Mean translational kinetic energy", "⟨Eₖ⟩ = ³⁄₂ kBT", "For an ideal gas in thermal equilibrium."],
      ["Pressure from molecular motion", "pV = ⅓N m⟨c²⟩", "m is mass per molecule; ⟨c²⟩ is mean square molecular speed."],
      ["Root-mean-square speed", "crms = √(3kBT / m)", "For particles of mass m in an ideal gas."],
    ],
  },
  {
    id: "oscillations",
    category: "Waves & optics",
    title: "Oscillations & simple harmonic motion",
    level: "A-level",
    summary:
      "Recognize SHM by its restoring acceleration and predict period and energy.",
    formulas: [
      ["SHM condition", "a = −ω²x", "Acceleration is proportional to displacement and directed toward equilibrium."],
      ["Displacement in SHM", "x = A cos(ωt + φ)", "A amplitude; φ phase constant; equivalent sine forms are also valid."],
      ["Period and angular frequency", "T = 2π / ω", "ω is angular frequency in rad s⁻¹."],
      ["Mass–spring oscillator", "T = 2π√(m / k)", "Ideal spring and small oscillations."],
      ["Simple pendulum", "T = 2π√(L / g)", "Small-angle approximation; L is pendulum length."],
      ["Total energy in SHM", "E = ½mω²A²", "Constant total energy for ideal undamped SHM."],
    ],
  },
  {
    id: "wave-properties",
    category: "Waves & optics",
    title: "Wave properties",
    level: "Core / AS / A-level",
    summary:
      "Connect wave speed, frequency, wavelength, phase, and energy transport.",
    formulas: [
      ["Wave equation", "v = fλ", "Wave speed v; frequency f; wavelength λ."],
      ["Frequency and period", "f = 1 / T", "Frequency is measured in hertz (Hz)."],
      ["Intensity", "I = P / A", "Power transferred per unit area; unit W m⁻²."],
      ["Inverse-square spreading", "I ∝ 1 / r²", "For a point source spreading uniformly into three dimensions."],
      ["Phase difference", "Δφ = 2π(Δx / λ)", "A path difference Δx corresponds to a phase difference in radians."],
    ],
  },
  {
    id: "superposition",
    category: "Waves & optics",
    title: "Superposition, interference & diffraction",
    level: "A-level",
    summary:
      "Use path difference to predict constructive and destructive interference patterns.",
    formulas: [
      ["Constructive interference", "path difference = nλ", "n is an integer; waves arrive in phase."],
      ["Destructive interference", "path difference = (n + ½)λ", "For two coherent waves of similar amplitude."],
      ["Young double-slit fringe spacing", "w = λD / d", "w fringe spacing; D screen distance; d slit separation; small-angle approximation."],
      ["Diffraction grating", "d sin θ = nλ", "d is slit spacing; n is diffraction order."],
      ["Single-slit minima", "a sin θ = nλ", "a slit width; n = 1, 2, …; small-angle approximations may apply."],
    ],
  },
  {
    id: "geometric-optics",
    category: "Waves & optics",
    title: "Geometric optics & lenses",
    level: "Core / AS / A-level",
    summary:
      "Trace rays through boundaries and thin lenses; pay attention to sign conventions.",
    formulas: [
      ["Refractive index", "n = c / v", "c speed of light in vacuum; v speed in the medium."],
      ["Snell’s law", "n₁ sin θ₁ = n₂ sin θ₂", "Angles are measured from the normal."],
      ["Critical angle", "sin θc = n₂ / n₁", "For light travelling from higher refractive index n₁ to lower n₂."],
      ["Thin lens equation", "1/f = 1/u + 1/v", "Use the real-is-positive convention: u object distance, v image distance, f focal length."],
      ["Linear magnification", "m = image height / object height = v / u", "Magnitude relation for the stated real-is-positive convention; image orientation may add a minus sign."],
      ["Lens power", "P = 1 / f", "f in metres; power in dioptres (D)."],
    ],
  },
  {
    id: "electric-circuits",
    category: "Electricity & magnetism",
    title: "Electric charge, current & circuits",
    level: "Core / AS / A-level",
    summary:
      "Relate charge flow to current, potential difference, resistance, and electrical energy.",
    formulas: [
      ["Current", "I = ΔQ / Δt", "Current is the rate of flow of charge; unit ampere (A)."],
      ["Potential difference", "V = W / Q", "Energy transferred per unit charge."],
      ["Ohm’s law", "V = IR", "For an ohmic conductor at constant physical conditions."],
      ["Electrical power", "P = IV = I²R = V² / R", "The alternative forms use Ohm’s law."],
      ["Electrical energy", "E = VQ = VIt", "For constant V and I over time t."],
      ["Resistors in series", "Rtotal = R₁ + R₂ + …", "The same current passes through each resistor."],
      ["Resistors in parallel", "1 / Rtotal = 1 / R₁ + 1 / R₂ + …", "The potential difference is the same across each branch."],
    ],
  },
  {
    id: "emf-resistivity",
    category: "Electricity & magnetism",
    title: "EMF, internal resistance & resistivity",
    level: "Core / AS / A-level",
    summary:
      "Model real sources and explain how a wire’s dimensions and material affect resistance.",
    formulas: [
      ["Resistivity", "R = ρL / A", "ρ resistivity (Ω m); L wire length; A cross-sectional area."],
      ["EMF", "ε = W / Q", "Energy supplied per unit charge by a source."],
      ["Terminal potential difference", "V = ε − Ir", "For a cell delivering current I through internal resistance r."],
      ["Series-cell source model", "εtotal = Σε   ·   rtotal = Σr", "For cells connected in series with matching orientation."],
      ["Electrical energy in a resistor", "E = I²Rt", "For steady current through a constant resistance."],
    ],
  },
  {
    id: "electric-fields",
    category: "Electricity & magnetism",
    title: "Electric fields & potential",
    level: "Core / AS / A-level",
    summary:
      "Describe forces and energy in uniform and radial electric fields.",
    formulas: [
      ["Coulomb’s law", "F = (1 / 4πε₀)|Qq| / r²", "Magnitude of force between point charges in vacuum."],
      ["Electric field strength", "E = F / q", "Force per unit positive test charge."],
      ["Radial field of a point charge", "E = (1 / 4πε₀)Q / r²", "Direction is outward for positive Q and inward for negative Q."],
      ["Uniform field", "E = V / d", "Between parallel plates away from edge effects."],
      ["Electric potential of a point charge", "V = (1 / 4πε₀)Q / r", "Potential is signed and defined as zero at infinity."],
      ["Potential energy", "ΔEₚ = qΔV", "Energy change for charge q moving through potential difference ΔV."],
    ],
  },
  {
    id: "capacitors",
    category: "Electricity & magnetism",
    title: "Capacitors & RC circuits",
    level: "A-level",
    summary:
      "Calculate stored charge and energy, then model exponential charging and discharging.",
    formulas: [
      ["Capacitance", "C = Q / V", "Charge Q stored per potential difference V; unit farad (F)."],
      ["Energy stored", "E = ½QV = ½CV² = Q² / (2C)", "Equivalent expressions for a capacitor."],
      ["Capacitors in parallel", "Ctotal = C₁ + C₂ + …", "Each capacitor has the same potential difference."],
      ["Capacitors in series", "1 / Ctotal = 1 / C₁ + 1 / C₂ + …", "Each capacitor stores the same magnitude of charge."],
      ["Time constant", "τ = RC", "After one time constant, charge during discharge falls to about 37%."],
      ["Discharge", "Q = Q₀e^(−t/RC)", "Ideal capacitor discharging through a resistor."],
      ["Charge", "Q = Q₀(1 − e^(−t/RC))", "Q₀ is the final charge when connected to a constant-voltage supply."],
    ],
  },
  {
    id: "magnetic-fields",
    category: "Electricity & magnetism",
    title: "Magnetic fields & forces",
    level: "A-level",
    summary:
      "Find forces on moving charges and current-carrying conductors in magnetic fields.",
    formulas: [
      ["Force on a current-carrying wire", "F = BIL sin θ", "θ is the angle between current and magnetic field."],
      ["Force on a moving charge", "F = Bqv sin θ", "θ is the angle between velocity and magnetic field."],
      ["Circular path of a charged particle", "r = mv / (B|q|)", "For velocity perpendicular to a uniform magnetic field; non-relativistic case."],
      ["Magnetic flux", "Φ = BA cos θ", "Uniform field through a flat area; θ is between field and surface normal."],
      ["Field near a long straight wire", "B = μ₀I / (2πr)", "For a long straight conductor in vacuum."],
    ],
  },
  {
    id: "induction-transformers",
    category: "Electricity & magnetism",
    title: "Electromagnetic induction & transformers",
    level: "A-level",
    summary:
      "Changing magnetic flux induces an EMF; Lenz’s law gives its opposing direction.",
    formulas: [
      ["Faraday’s law", "ε = −N ΔΦ / Δt", "N turns; the minus sign expresses Lenz’s law."],
      ["Flux linkage", "NΦ = BAN cos θ", "For a coil of N turns in a uniform magnetic field."],
      ["Motional EMF", "ε = BLv", "Straight conductor of length L moving perpendicular to B and its own length."],
      ["Ideal transformer ratio", "Vp / Vs = Np / Ns", "Primary and secondary voltages are RMS values for AC."],
      ["Ideal transformer power", "VpIp = VsIs", "Assumes no energy losses."],
    ],
  },
  {
    id: "alternating-current",
    category: "Electricity & magnetism",
    title: "Alternating current & reactance",
    level: "A-level",
    summary:
      "Use RMS values for AC power and describe the frequency response of capacitors and inductors.",
    formulas: [
      ["RMS voltage", "Vrms = V₀ / √2", "For a sinusoidal voltage with peak value V₀."],
      ["RMS current", "Irms = I₀ / √2", "For a sinusoidal current with peak value I₀."],
      ["Average AC power", "P = Vrms Irms cos φ", "φ is the phase angle between voltage and current."],
      ["Capacitive reactance", "XC = 1 / (ωC)", "ω = 2πf; reactance decreases as frequency increases."],
      ["Inductive reactance", "XL = ωL", "ω = 2πf; reactance increases as frequency increases."],
      ["LC resonance frequency", "f₀ = 1 / (2π√LC)", "Ideal LC circuit resonance; resistor losses are ignored."],
    ],
  },
  {
    id: "quantum-physics",
    category: "Modern physics",
    title: "Photons, quantum physics & matter waves",
    level: "A-level",
    summary:
      "Explore quantized light energy, the photoelectric effect, and de Broglie wavelengths.",
    formulas: [
      ["Photon energy", "E = hf = hc / λ", "h Planck constant; f frequency; λ wavelength."],
      ["Photon momentum", "p = h / λ", "For a photon in vacuum."],
      ["Photoelectric equation", "hf = φ + Eₖ,max", "φ is work function; emission requires hf ≥ φ."],
      ["Maximum photoelectron energy", "Eₖ,max = eVs", "Stopping potential Vs for an electron of charge magnitude e."],
      ["de Broglie wavelength", "λ = h / p", "Matter-wave wavelength for a particle with momentum p."],
      ["Electronvolt", "1 eV = 1.602 × 10⁻¹⁹ J", "Energy gained by one elementary charge moving through 1 V."],
    ],
  },
  {
    id: "particle-physics",
    category: "Modern physics",
    title: "Particle physics & fundamental interactions",
    level: "AS / A-level",
    summary:
      "Classify particles, use conservation rules in particle interactions and connect matter to its fundamental constituents.",
    formulas: [
      ["Quarks", "up, down, charm, strange, top, bottom", "Hadrons are made from quarks; protons and neutrons are baryons."],
      ["Baryons and mesons", "baryon = 3 quarks · meson = quark + antiquark", "These are hadron families held together by the strong interaction."],
      ["Leptons", "electron · muon · tau · neutrinos", "Leptons are not made of quarks and do not experience the strong interaction."],
      ["Conservation in interactions", "charge · baryon number · lepton number", "Check the relevant conserved quantities on both sides of a particle equation."],
      ["Antiparticles", "same mass · opposite charge and quantum numbers", "Pair creation and annihilation obey conservation of energy and momentum."],
    ],
  },
  {
    id: "physics-practical-skills",
    category: "Foundations",
    title: "Practical skills, graphs & uncertainty",
    level: "AS / A-level",
    summary:
      "Plan measurements, process data and use graphs and uncertainties to judge the quality of experimental evidence.",
    formulas: [
      ["Gradient from a graph", "gradient = Δy / Δx", "Use a large triangle on the best-fit line and include units."],
      ["Percentage uncertainty", "(absolute uncertainty / measured value) × 100%", "For products and quotients, percentage uncertainties are commonly combined."],
      ["Repeated measurements", "mean = Σx / n", "Repeated readings help estimate random variation; investigate anomalous results rather than silently discarding them."],
      ["Linearisation", "transform variables to y = mx + c", "A straight-line graph can reveal a relationship and allow a parameter to be found from its gradient."],
      ["Significant figures", "report precision consistent with measurements", "Do not imply greater precision than the instruments and uncertainty support."],
    ],
  },
  {
    id: "nuclear-physics",
    category: "Modern physics",
    title: "Nuclear physics & radioactivity",
    level: "A-level",
    summary:
      "Describe radioactive decay statistically and connect nuclear mass changes to energy.",
    formulas: [
      ["Radioactive decay", "N = N₀e^(−λt)", "N undecayed nuclei after time t; λ decay constant."],
      ["Activity", "A = λN", "Decays per second; unit becquerel (Bq)."],
      ["Half-life", "t½ = ln 2 / λ", "Time for the number of undecayed nuclei or activity to halve."],
      ["Half-life form", "N = N₀(½)^(t/t½)", "Equivalent decay equation using half-life."],
      ["Mass–energy equivalence", "E = mc²", "A mass change Δm corresponds to energy ΔE = Δmc²."],
      ["Binding energy", "Ebinding = Δm c²", "Δm is the mass defect between separated nucleons and the bound nucleus."],
    ],
  },
  {
    id: "medical-physics",
    category: "Modern physics",
    title: "Medical imaging & radiation",
    level: "Extension",
    summary:
      "Apply waves and nuclear physics to ultrasound, X-rays, and radiation attenuation.",
    formulas: [
      ["Ultrasound echo depth", "depth = ct / 2", "t is round-trip echo time; c is sound speed in the tissue."],
      ["Attenuation", "I = I₀e^(−μx)", "μ attenuation coefficient; x material thickness."],
      ["Half-value thickness", "x½ = ln 2 / μ", "Thickness that reduces intensity to one half in the exponential model."],
      ["Radiation dose", "absorbed dose = energy / mass", "Unit gray (Gy) = J kg⁻¹."],
      ["Equivalent dose", "H = wR D", "Radiation weighting factor wR times absorbed dose D; unit sievert (Sv)."],
    ],
  },
  {
    id: "astrophysics",
    category: "Space & relativity",
    title: "Astrophysics & cosmology",
    level: "A-level",
    summary:
      "Estimate stellar properties, distances, redshifts, and the expansion rate of the universe.",
    formulas: [
      ["Luminosity and flux", "F = L / (4πd²)", "Isotropic source; L luminosity, d distance, F apparent flux."],
      ["Stefan–Boltzmann law", "L = 4πR²σT⁴", "Blackbody star of radius R and surface temperature T."],
      ["Wien’s displacement law", "λmax T = b", "b ≈ 2.90 × 10⁻³ m K for an ideal blackbody."],
      ["Redshift", "z = Δλ / λ₀", "For small speeds, z ≈ v / c; use the relativistic relation at high speeds."],
      ["Hubble–Lemaître law", "v = H₀d", "Approximation for recession speed at relatively small cosmological redshift."],
      ["Parallax distance", "d(pc) = 1 / p(arcsec)", "Stellar parallax p in arcseconds; distance d in parsecs."],
    ],
  },
  {
    id: "special-relativity",
    category: "Space & relativity",
    title: "Special relativity",
    level: "Extension",
    summary:
      "An extension topic for speeds approaching the speed of light; Newtonian mechanics is recovered at low speeds.",
    formulas: [
      ["Lorentz factor", "γ = 1 / √(1 − v²/c²)", "v is relative speed; c is the speed of light in vacuum."],
      ["Time dilation", "Δt = γΔt₀", "Δt₀ is proper time measured in the frame where events occur at one place."],
      ["Length contraction", "L = L₀ / γ", "L₀ is proper length measured in the object’s rest frame."],
      ["Relativistic momentum", "p = γmv", "For a particle of rest mass m and speed v."],
      ["Total relativistic energy", "E = γmc²", "At rest this reduces to rest energy E₀ = mc²."],
    ],
  },
];

window.initCoursePath({
  chapters,
  basePath: "/Physics",
  name: "Physics",
  entryNoun: "formulas",
  detailLabel: "Symbols & units",
  entryHeading: "Key formulas & relationships",
});
