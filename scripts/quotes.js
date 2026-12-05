(function () {
	'use strict';

	var HOMELAB_QUOTES = [
		{
			id: 'mystery-cannot-survive-sufficient-logs',
			quote: "A mystery cannot survive indefinitely in the presence of sufficient log files.",
			category: "The \"That's Weird...\" Collection",
			context: "No bug, daemon crash, or network glitch can stay hidden once diagnostic log levels are elevated and timestamps are cross-correlated.",
			projectTitle: "Systems Administration & Log Forensics",
			projectHref: "projects.html"
		},
		{
			id: 'technical-expertise-faster-than-ownership',
			quote: "Nothing increases technical expertise faster than ownership.",
			category: "Philosophy & Mindset",
			context: "Running your own bare-metal services and taking responsibility for production uptime teaches systems engineering ten times faster than read-only theory.",
			projectTitle: "Andrew Van Ek \u2014 Homelab Philosophy",
			projectHref: "index.html"
		},
		{
			id: 'dashboard-so-uneventful-forget-exists',
			quote: "May your monitoring dashboard remain so uneventful that you forget it exists.",
			category: "Philosophy & Mindset",
			context: "The highest mark of infrastructure engineering is silent, uninterrupted reliability where green status indicators become mundane background scenery.",
			projectTitle: "Homelab Fleet Telemetry & Monitoring",
			projectHref: "stats.html"
		},
		{
			id: 'true-benchmark-ai-explain-the-printer',
			quote: "The true benchmark of artificial intelligence is whether it can explain the printer.",
			category: "AI & Local Models",
			context: "Multimodal reasoning models can solve advanced calculus, but explaining why the network printer paused queue job #384 remains the ultimate frontier.",
			projectTitle: "AI Labs & Diagnostics",
			projectHref: "lab.html"
		},
		{
			id: 'every-terminal-command-harmless-until-proven',
			quote: "Every terminal command is harmless until proven otherwise.",
			category: "The \"That's Weird...\" Collection",
			context: "Dedicated to the fleeting moment of supreme confidence right before pressing Enter and noticing an unintended wildcard expansion.",
			projectTitle: "Systems Administration & CLI Automation",
			projectHref: "projects.html"
		},
		{
			id: 'system-stable-until-decided-to-improve',
			quote: "The system was stable right up until you decided to improve it.",
			category: "The \"That's Weird...\" Collection",
			context: "Dedicated to the irresistible temptation to apply 'one tiny harmless optimization' to a server that had been humming flawlessly for six months.",
			projectTitle: "Homelab Systems Maintenance",
			projectHref: "maintenance.html"
		},
		{
			id: 'may-your-quick-fixes-remain-quick',
			quote: "May your quick fixes remain quick.",
			category: "Philosophy & Mindset",
			context: "Honoring the temporary five-minute shell alias or cron workaround that quietly anchors critical production infrastructure three years later.",
			projectTitle: "Andrew Van Ek \u2014 Systems Philosophy",
			projectHref: "index.html"
		},
		{
			id: 'saturday-projects-conclude-on-saturday',
			quote: "May your Saturday projects conclude on Saturday.",
			category: "Philosophy & Mindset",
			context: "Dedicated to the casual Saturday morning homelab tune-up that mysteriously escalates into a bare-metal OS reinstall at 11:45 PM on Sunday.",
			projectTitle: "Homelab Weekend Engineering",
			projectHref: "projects.html"
		},
		{
			id: 'curiosity-not-exceed-available-free-time',
			quote: "May your curiosity not exceed your available free time.",
			category: "College & Computing",
			context: "A gentle warning for student systems engineers tempted to explore kernel tracepoints and compiler optimizations at 2:00 AM before an 8:00 AM exam.",
			projectTitle: "College & Computing Field Notes",
			projectHref: "about.html"
		},
		{
			id: 'nuc-performing-duties-nobody-assigned',
			quote: "May your Intel NUC continue performing duties nobody formally assigned to it.",
			category: "Thermals & Hardware",
			context: "Celebrating the headless NUC quietly running DNS proxies, container clusters, mining relays, and backup daemons simultaneously.",
			projectTitle: "Headless Intel NUC Alpine Storage Recovery",
			projectHref: "projects.html#intel-nuc-alpine-storage-recovery-title"
		},
		{
			id: 'faithful-server-asks-for-little-inconvenient-moments',
			quote: "A faithful server asks for little and chooses inconvenient moments to ask.",
			category: "Philosophy & Mindset",
			context: "Home servers run silently without intervention for months until deciding to report SMART disk degradation right as you head out of town.",
			projectTitle: "Homelab Storage Reliability",
			projectHref: "stats.html"
		},
		{
			id: 'van-ek-first-law-infrastructure',
			quote: "Van Ek's First Law of Infrastructure: Every machine eventually becomes important.",
			category: "Laws & Axioms",
			context: "No matter how modest or temporary a node's initial deployment is, vital automated dependencies will inevitably migrate to it.",
			projectTitle: "Andrew Van Ek \u2014 Homelab Axioms",
			projectHref: "quotes.html"
		},
		{
			id: 'van-ek-second-law-infrastructure',
			quote: "Van Ek's Second Law of Infrastructure: The importance of a service is discovered only after it stops running.",
			category: "Laws & Axioms",
			context: "Documenting service dependencies is optional until an unannounced reboot reveals which automated workflows fail first.",
			projectTitle: "Andrew Van Ek \u2014 Homelab Axioms",
			projectHref: "quotes.html"
		},
		{
			id: 'van-ek-third-law-infrastructure',
			quote: "Van Ek's Third Law of Infrastructure: The machine I understand the least performs the most critical task.",
			category: "Laws & Axioms",
			context: "The black-box appliance configured during a late-night troubleshooting session quietly underpins the entire local subnet.",
			projectTitle: "Andrew Van Ek \u2014 Homelab Axioms",
			projectHref: "quotes.html"
		},
		{
			id: 'van-ek-fourth-law-infrastructure',
			quote: "Van Ek's Fourth Law of Infrastructure: If a system has operated flawlessly for a year, it will be improved even if it didn't want to be.",
			category: "Laws & Axioms",
			context: "Uninterrupted stability is perceived as an open invitation for an unplanned feature upgrade or kernel reconfiguration.",
			projectTitle: "Andrew Van Ek \u2014 Homelab Axioms",
			projectHref: "quotes.html"
		},
		{
			id: 'van-ek-fifth-law-infrastructure',
			quote: "Van Ek's Fifth Law of Infrastructure: No spare computer remains spare forever.",
			category: "Laws & Axioms",
			context: "Any functional motherboard or surplus laptop will inevitably find itself commissioned as a dedicated node within 72 hours.",
			projectTitle: "Andrew Van Ek \u2014 Homelab Axioms",
			projectHref: "quotes.html"
		},
		{
			id: 'van-ek-sixth-law-infrastructure',
			quote: "Van Ek's Sixth Law of Infrastructure: Every homelab contains one machine carrying responsibilities it never agreed to.",
			category: "Laws & Axioms",
			context: "Dedicated to the low-power mini-PC simultaneously hosting DNS sinks, container registries, reverse proxies, and cron pipelines.",
			projectTitle: "Andrew Van Ek \u2014 Homelab Axioms",
			projectHref: "quotes.html"
		},
		{
			id: 'van-ek-seventh-law-infrastructure',
			quote: "Van Ek's Seventh Law of Infrastructure: Removing a server reveals at least three things that secretly depended on it.",
			category: "Laws & Axioms",
			context: "Decommissioning any hardware always triggers immediate cascading discovery of undocumented background synchronization tasks.",
			projectTitle: "Andrew Van Ek \u2014 Homelab Axioms",
			projectHref: "quotes.html"
		},
		{
			id: 'first-law-of-troubleshooting',
			quote: "The First Law of Troubleshooting: The problem is always simpler than your third theory and more complicated than your first.",
			category: "Laws & Axioms",
			context: "Root-cause diagnostics rarely conform to the initial obvious assumption or the elaborate multi-layer conspiracy hypothesis.",
			projectTitle: "Field Troubleshooting & Diagnostics",
			projectHref: "projects.html"
		},
		{
			id: 'second-law-of-troubleshooting',
			quote: "The Second Law of Troubleshooting: The probability of solving a problem rises dramatically five minutes before asking for help.",
			category: "Laws & Axioms",
			context: "Formulating the diagnostic question or typing the service desk ticket immediately exposes the missing configuration detail.",
			projectTitle: "Field Troubleshooting & Diagnostics",
			projectHref: "projects.html"
		},
		{
			id: 'third-law-of-troubleshooting',
			quote: "The Third Law of Troubleshooting: Reading logs is easier after you've guessed incorrectly.",
			category: "Laws & Axioms",
			context: "Observing what failed under a mistaken assumption illuminates the exact line in syslog explaining the true underlying issue.",
			projectTitle: "Field Troubleshooting & Diagnostics",
			projectHref: "projects.html"
		},
		{
			id: 'fourth-law-of-troubleshooting',
			quote: "The Fourth Law of Troubleshooting: The issue will reproduce flawlessly until somebody important begins watching.",
			category: "Laws & Axioms",
			context: "The Heisenberg principle of systems administration: the act of observation temporarily restores optimal operation.",
			projectTitle: "Field Troubleshooting & Diagnostics",
			projectHref: "projects.html"
		},
		{
			id: 'fifth-law-of-troubleshooting',
			quote: "The Fifth Law of Troubleshooting: Every error message contains useful information except the one currently displayed.",
			category: "Laws & Axioms",
			context: "Generic modal dialogs mask the single underlying stack trace buried three levels deep in a rotated diagnostic log.",
			projectTitle: "Field Troubleshooting & Diagnostics",
			projectHref: "projects.html"
		},
		{
			id: 'sixth-law-of-troubleshooting',
			quote: "The Sixth Law of Troubleshooting: The final fix will seem obvious enough to be annoying.",
			category: "Laws & Axioms",
			context: "Hours of packet tracing and registry audits culminate in toggling a single mismatched Boolean flag.",
			projectTitle: "Field Troubleshooting & Diagnostics",
			projectHref: "projects.html"
		},
		{
			id: 'seventh-law-of-troubleshooting',
			quote: "The Seventh Law of Troubleshooting: Every investigation eventually answers a different question than the one that started it.",
			category: "Laws & Axioms",
			context: "Tracing an unexpected DNS query timeout inevitably uncovers and resolves a long-forgotten cron syntax error.",
			projectTitle: "Field Troubleshooting & Diagnostics",
			projectHref: "projects.html"
		},
		{
			id: 'first-law-of-documentation',
			quote: "The First Law of Documentation: Documentation is never consulted until after the third failed attempt.",
			category: "Laws & Axioms",
			context: "Trial and error remains the default runbook until repeated CLI syntax rejections force opening the documentation.",
			projectTitle: "Systems Documentation & Runbooks",
			projectHref: "projects.html"
		},
		{
			id: 'second-law-of-documentation',
			quote: "The Second Law of Documentation: The accuracy of documentation is inversely proportional to its confidence.",
			category: "Laws & Axioms",
			context: "The most definitive, boldfaced troubleshooting wikis are the most likely to reference deprecated command-line flags.",
			projectTitle: "Systems Documentation & Runbooks",
			projectHref: "projects.html"
		},
		{
			id: 'fourth-law-of-documentation',
			quote: "The Fourth Law of Documentation: The most valuable note is the one explaining why.",
			category: "Laws & Axioms",
			context: "Configuration parameters describe what changed; only the rationale prevents someone from reverting it six months later.",
			projectTitle: "Systems Documentation & Runbooks",
			projectHref: "projects.html"
		},
		{
			id: 'second-law-of-upgrades',
			quote: "The Second Law of Upgrades: Compatibility is temporary.",
			category: "Laws & Axioms",
			context: "Every stable driver-library pairing exists on borrowed time pending the next upstream release cycle.",
			projectTitle: "Software Upgrades & Infrastructure",
			projectHref: "projects.html"
		},
		{
			id: 'third-law-of-upgrades',
			quote: "The Third Law of Upgrades: The phrase \"while we're at it\" doubles project duration.",
			category: "Laws & Axioms",
			context: "Minor routine package maintenance expands into a complete architectural migration the moment scope creep enters the discussion.",
			projectTitle: "Software Upgrades & Infrastructure",
			projectHref: "projects.html"
		},
		{
			id: 'fourth-law-of-upgrades',
			quote: "The Fourth Law of Upgrades: The safest system is the one nobody has touched recently.",
			category: "Laws & Axioms",
			context: "Record uptime figures are preserved through disciplined restraint and resisting the urge to touch running production configs.",
			projectTitle: "Software Upgrades & Infrastructure",
			projectHref: "projects.html"
		},
		{
			id: 'fifth-law-of-upgrades',
			quote: "The Fifth Law of Upgrades: There is no such thing as changing only one thing.",
			category: "Laws & Axioms",
			context: "Every isolated configuration parameter carries an invisible blast radius across interconnected network services.",
			projectTitle: "Software Upgrades & Infrastructure",
			projectHref: "projects.html"
		},
		{
			id: 'fifth-law-of-semester-planning',
			quote: "The Fifth Law of Semester Planning: Every organized folder eventually becomes a miscellaneous folder.",
			category: "Laws & Axioms",
			context: "Carefully constructed academic directory taxonomies inevitably surrender to 11:59 PM deadline desktop file dumps.",
			projectTitle: "College & Computing Field Notes",
			projectHref: "about.html"
		},
		{
			id: 'law-of-saturday-projects',
			quote: "The Law of Saturday Projects: A project scheduled for Saturday concludes at the first of the following: project completion, exhaustion, or Monday.",
			category: "Laws & Axioms",
			context: "Weekend engineering sprints expand to fill all available waking hours until the Monday work week intervenes.",
			projectTitle: "Andrew Van Ek \u2014 Homelab Axioms",
			projectHref: "quotes.html"
		},
		{
			id: 'if-it-isnt-broke',
			quote: "If it isn't broke, do fix it.",
			category: 'Philosophy & Mindset',
			context: 'The foundational engineering philosophy behind continuously optimizing, stress-testing, and upgrading stable homelab systems before failure strikes.',
			projectTitle: 'Andrew Van Ek &mdash; Homelab Philosophy',
			projectHref: 'index.html'
		},
		{
			id: 'thermal-100-deg',
			quote: 'May your temperatures be 100 degrees Fahrenheit, not 100 degrees CPU.',
			category: 'Thermals & Hardware',
			context: 'Born during an intensive heatsink overhaul, Arctic MX-4 repaste, and fan airflow optimization on an overheating laptop.',
			projectTitle: 'HP Laptop Cooling Refresh: Thermal Interface Replacement',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'adguard-magicdns',
			quote: "It's not DNS. There's no way it's DNS. It was DNS.",
			category: 'Networking & DNS',
			context: "When an encrypted DoH profile reports 'Device not protected' because a mesh VPN silently seized resolver slot #1 with priority order 100400.",
			projectTitle: 'Distraction-Free Workstation Filtering: AdGuard Cloud DNS & Tailscale Coexistence',
			projectHref: 'projects.html#adguard-dns-focus-profile-title'
		},
		{
			id: 'slideshow-usb-curse',
			quote: 'A USB SATA enclosure never disconnects... except five minutes before guests arrive for dinner.',
			category: 'Storage & Recovery',
			context: 'An external Sabrent SATA drive mysteriously reset its SCSI bus from /dev/sdc1 to /dev/sdd1, inspiring a persistent 15-minute kernel watchdog.',
			projectTitle: 'Intranet Gathering Slideshow, TLS & Recovery',
			projectHref: 'projects.html#slideshow-party-intranet-title'
		},
		{
			id: 'nuc-grub-cursor',
			quote: "A server isn't bricked as long as GRUB still blinks its cursor at you.",
			category: 'Storage & Recovery',
			context: 'Rescuing a critical headless Intel NUC after an initramfs corruption using live USB forensics, WSL2 disk mounting, and manual kernel recovery.',
			projectTitle: 'Headless Intel NUC Alpine Storage Recovery',
			projectHref: 'projects.html#intel-nuc-alpine-storage-recovery-title'
		},
		{
			id: 'lenovo-swollen-battery',
			quote: 'Never underestimate a stripped screw guarding a swollen lithium battery.',
			category: 'Thermals & Hardware',
			context: 'Happened while tearing down a Lenovo IdeaPad 2 11 to safely extract the motherboard and daughterboards. (The 2011 MacBook Pro battery was happily fine).',
			projectTitle: '2011 MacBook Pro Battery Removal & Hardware Isolation',
			projectHref: 'projects.html#macbook-2011-battery-removal-title'
		},
		{
			id: 'samsung-code-43',
			quote: 'The USB set address request failed, but engineer optimism remains persistent across reboots.',
			category: 'Legacy & Embedded',
			context: 'Navigating Windows Plug-and-Play Code 43 dropouts, 2014 OEM drivers, and micro-USB cable swaps while preparing a Samsung Galaxy S4 Mini for rooting.',
			projectTitle: 'Samsung Galaxy S4 Mini (SCH-I435): USB Troubleshooting',
			projectHref: 'projects.html#samsung-i435-rooting-title'
		},
		{
			id: 'qualcomm-diag-puzzle',
			quote: 'A flip phone without a carrier contract is just an embedded puzzle waiting for Qualcomm DIAG mode.',
			category: 'Legacy & Embedded',
			context: 'Sideloading BREW games and extracting decade-old family photos from an LG Accolade and Samsung Intensity II over raw serial AT diagnostics.',
			projectTitle: 'LG Accolade (VX5600): Qualcomm DIAG Exploitation & BREW Sideloading',
			projectHref: 'projects.html#lg-vx5600-brew-reversing-title'
		},
		{
			id: 'malware-undo-button',
			quote: 'Always snapshot before you detonate. The undo button is the truest virtue in malware analysis.',
			category: 'Security & Forensics',
			context: 'Detonating vintage worms, screen lockers, and ransomware in an isolated virtualized sandbox without letting packets leak to the physical LAN.',
			projectTitle: 'Windows XP Malware Lab: Offline VM Setup & Snapshot Recovery',
			projectHref: 'projects.html#windows-xp-malware-lab-title'
		},
		{
			id: 'bedroom-radiator-llm',
			quote: 'Why pay monthly cloud GPU fees when your bedroom radiator can stream 9B parameter tokens?',
			category: 'AI & Local Models',
			context: 'Deploying persistent GLM-4-9B quantized inference across a private Tailscale mesh streaming directly from local <span class="tech-term" data-term="homelab-silicon">homelab silicon</span>.',
			projectTitle: 'Persistent Homelab LLM Inference & Private Tailscale Mesh Streaming',
			projectHref: 'projects.html#glm4-tailscale-homelab-title'
		},
		{
			id: 'interstate-printer-enlightenment',
			quote: 'If you can ping your desk printer from an interstate rest stop over an encrypted WireGuard tunnel, you have achieved enlightenment.',
			category: 'Networking & DNS',
			context: 'Relaying raw CUPS IPP printing protocols over an Alpine Linux Tailscale reverse proxy without exposing ports to the public Internet.',
			projectTitle: 'Secure Out-of-Network Printing & Device Reverse Proxy via Tailscale',
			projectHref: 'projects.html#tailscale-printer-relay-title'
		},
		{
			id: 'bluefruit-clock-cycles',
			quote: "If your microcontroller isn't simultaneously blinking RGB NeoPixels and mining Duino-Coin, you're wasting clock cycles.",
			category: 'Fleet Mining',
			context: 'Coupling environmental temperature telemetry with AVR micro-mining alongside an Intel NUC cluster.',
			projectTitle: 'Circuit Playground Bluefruit: Live Room Telemetry & Duino-Coin',
			projectHref: 'projects.html#bluefruit-room-telemetry-title'
		},
		{
			id: 'drive-c-archaeology',
			quote: 'Drive C: never actually runs out of space; it merely accumulates forgotten cache archives.',
			category: 'Storage & Recovery',
			context: 'Executing precision filesystem forensics to liberate 65+ GB of trapped installer caches, shadow logs, and temp staging trees on Windows (<span class="tech-term" data-term="cache-archive">cache archives</span>).',
			projectTitle: 'Autonomous Drive C Forensics & Precision Reclamation',
			projectHref: 'projects.html#internal-drive-c-forensics-title'
		},
		{
			id: 'fleet-fan-curve-song',
			quote: "The fan curve doesn't whine; it sings the harmonious song of fleet hash rate.",
			category: 'Fleet Mining',
			context: 'Tuning custom workload intensities across M1 Apple Silicon, Intel Core i7 workstations, and AMD Ryzen laptops under MoneroOcean stratum telemetry.',
			projectTitle: 'Multi-Rig Stratum Worker Telemetry & Rig Disambiguation',
			projectHref: 'maintenance.html#macbook-air-m1-moneroocean-worker-naming-and-rig-telemetry'
		},
		{
			id: 'heatsink-cpu-lift',
			quote: 'May your heatsinks lift cleanly and not take the CPU with them.',
			category: 'Thermals & Hardware',
			context: 'A troubleshooting maxim for anyone who has ever pried up an AMD or laptop heatsink only to find the socketed CPU vacuum-glued directly to the copper heatpipe.',
			projectTitle: 'HP Laptop Cooling Refresh: Thermal Interface Replacement',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'thermal-pad-origins',
			quote: 'May every thermal pad stay in one piece long enough for you to figure out where it came from.',
			category: 'Thermals & Hardware',
			context: 'Dedicated to the mysterious crumbling blue and pink VRM pads that tear in half when separating the vapor chamber from the motherboard.',
			projectTitle: 'HP Laptop Cooling Refresh: Thermal Interface Replacement',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'ptm7950-perfect-contact',
			quote: 'May your PTM7950 make perfect contact on the first mount.',
			category: 'Thermals & Hardware',
			context: 'A tribute to the delicate art of peeling microscopic plastic backing film off <span class="tech-term" data-term="ptm7950">PTM7950 phase-change material</span> without ripping the pad before screw torquedown.',
			projectTitle: 'HP Laptop Cooling Refresh: Thermal Interface Replacement',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'idle-temps-cool-fans-quiet',
			quote: 'May your idle temps be cool, your fans be quiet, and your benchmarks be stable.',
			category: 'Thermals & Hardware',
			context: 'The ultimate trifecta of homelab bliss after repasting copper heatsinks and stress-testing Cinebench loops with zero thermal throttling.',
			projectTitle: 'HP Laptop Cooling Refresh: Thermal Interface Replacement',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'ribbon-cable-beneath-keyboard',
			quote: 'May not a single ribbon cable be forgotten beneath the keyboard.',
			category: 'Thermals & Hardware',
			context: 'Because snapping all 36 plastic chassis clips back together only to discover the trackpad or keyboard ribbon cable is trapped underneath the board is true pain.',
			projectTitle: 'HP Laptop Cooling Refresh & MacBook Hardware Teardowns',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'workstation-screw-surplus',
			quote: 'A workstation taken apart in two hours shall be reassembled in six. A workstation taken apart in six hours shall still somehow have one screw left over.',
			category: 'Thermals & Hardware',
			context: 'The unwritten law of hardware repair: no matter how meticulously you organize your magnetic screw trays, the chassis always claims a surplus tribute.',
			projectTitle: 'HP ZBook Fury & Hardware Teardowns',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'fury-performance-not-temps',
			quote: 'May your Fury be furious only in performance, never in temperatures.',
			category: 'Thermals & Hardware',
			context: 'Dedicated to the HP ZBook Fury Mobile Workstation (FREEHPGAMER) pushing max multi-threaded compute while keeping its dual vapor chamber chill.',
			projectTitle: 'HP ZBook Fury MoneroOcean Stratum Worker Telemetry',
			projectHref: 'maintenance.html#hp-zbook-fury-moneroocean-worker-naming-and-rig-telemetry'
		},
		{
			id: 'thanksgiving-turkey-troubleshooting',
			quote: 'May Thanksgiving bring more turkey than troubleshooting.',
			category: 'Philosophy & Mindset',
			context: 'The ultimate holiday homelab blessing for IT specialists and homelabbers tasked with family tech support between dinner courses.',
			projectTitle: 'Intranet Gathering Slideshow & Homelab Platforms',
			projectHref: 'projects.html#slideshow-party-intranet-title'
		},
		{
			id: 'connector-satisfying-click',
			quote: 'May every connector click satisfyingly into place.',
			category: 'Thermals & Hardware',
			context: 'That sublime, unmistakable tactile snap when an internal motherboard socket, battery harness, or front panel cable locks in securely on the first try.',
			projectTitle: 'MacBook & Lenovo Teardowns: Power Isolation',
			projectHref: 'projects.html#macbook-2011-battery-removal-title'
		},
		{
			id: 'three-disassemblies-cable',
			quote: 'The first disassembly builds confidence. The second disassembly builds skill. The third disassembly exists because you forgot a cable.',
			category: 'Thermals & Hardware',
			context: 'The universal three-stage cycle of laptop maintenance known to every engineer who has had to reopen a fully snapped chassis to plug in a trapped trackpad lead.',
			projectTitle: 'HP Laptop Cooling Refresh & Chassis Maintenance',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'ptm7950-schrodinger-spread',
			quote: 'May your PTM7950 spread perfectly despite your inability to actually see it spread.',
			category: 'Thermals & Hardware',
			context: 'The Schrödinger’s thermal paste paradox: you torque down the heatsink, turn on the machine, and can only trust the thermodynamics working unseen beneath the copper.',
			projectTitle: 'HP Laptop Cooling Refresh: Thermal Interface Replacement',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'never-hear-noise-before',
			quote: "And may you never hear the words: “Huh... it wasn't making that noise before.”",
			category: 'Philosophy & Mindset',
			context: 'The seven most terrifying words in systems engineering, usually whispered immediately after pressing the power button following a routine hardware overhaul.',
			projectTitle: 'Headless Intel NUC & Fleet Diagnostics',
			projectHref: 'projects.html#intel-nuc-alpine-storage-recovery-title'
		},
		{
			id: 'gpa-vs-cpu-temps',
			quote: 'May your GPA rise faster than your CPU temperatures.',
			category: 'College & Computing',
			context: 'The ultimate survival proverb for engineering midterms, computer science finals, and all-night project compile marathons.',
			projectTitle: 'Career, Education & About Andrew Van Ek',
			projectHref: 'about.html'
		},
		{
			id: 'battery-swelling-theoretical',
			quote: 'May your battery swelling remain strictly theoretical.',
			category: 'Thermals & Hardware',
			context: 'Staring anxiously at your aluminum trackpad to confirm it still clicks, rather than morphing into a puffed-up lithium spicy pillow.',
			projectTitle: '2011 MacBook Pro Battery Removal & Hardware Isolation',
			projectHref: 'projects.html#macbook-2011-battery-removal-title'
		},
		{
			id: 'zoom-chrome-ram-exam',
			quote: 'May Zoom not crash during exams, and may Chrome consume only a reasonable amount of RAM.',
			category: 'College & Computing',
			context: 'Testing the limits of browser stability and unified memory while juggling lockdown exam browsers and 47 reference tabs.',
			projectTitle: 'GVSU IT Service Desk & Class Assistant Bot',
			projectHref: 'chat.html'
		},
		{
			id: 'm-series-efficiency-gaming-envy',
			quote: 'May your efficiency cores stay efficient, may your performance cores perform, and may every Windows gaming laptop owner begrudgingly admit: “Okay, that is actually pretty good battery life.”',
			category: 'Apple Silicon & Mining',
			context: 'Unplugging an M1 MacBook Air at 8:00 AM, taking notes in four lectures, compiling code, mining in the background, and still having 60% battery at sunset.',
			projectTitle: 'MacBook Air M1 MoneroOcean Stratum Worker Telemetry',
			projectHref: 'maintenance.html#macbook-air-m1-moneroocean-worker-naming-and-rig-telemetry'
		},
		{
			id: 'macbook-mining-and-activity-monitor',
			quote: 'May your MacBook be cool during class, hot during mining, silent during lectures, and loud during benchmarks—and may no professor ever glance over your shoulder at Activity Monitor and ask: “Why is your laptop utilizing 800% CPU?” Because some questions are best left unanswered.',
			category: 'Apple Silicon & Mining',
			context: 'Operating an Apple Silicon workstation that seamlessly shapeshifts between an obedient lecture notepad and an 8-core MoneroOcean stratum worker in the back row of class.',
			projectTitle: 'MacBook Air M1 MoneroOcean Stratum Worker Telemetry',
			projectHref: 'maintenance.html#macbook-air-m1-moneroocean-worker-naming-and-rig-telemetry'
		},
		{
			id: 'avahi-mdns-local',
			quote: 'You can take the engineer out of the LAN, but you cannot stop Avahi mDNS from claiming .local.',
			category: 'Networking & DNS',
			context: 'Circumventing <span class="tech-term" data-term="doh-private-relay">Apple iOS DoH proxy redirects</span> by broadcasting zero-configuration Multicast DNS to claim the <span class="tech-term" data-term="dot-local-domain">.local domain</span>.',
			projectTitle: 'Intranet Gathering Slideshow, TLS, Facial Moderation & Avahi mDNS',
			projectHref: 'projects.html#slideshow-party-intranet-title'
		}
,
		{
			id: 'button-click-user-expectation',
			quote: 'May every button click do exactly what the user expects, and not what the software intended.',
			category: 'Philosophy & Mindset',
			context: 'Bridging the timeless chasm between what a human intuitively expects an interface to do and what the software architecture assumed they wanted.',
			projectTitle: 'Andrew Van Ek &mdash; Homelab Philosophy',
			projectHref: 'about.html'
		},
		{
			id: 'customers-describe-only-what-matters',
			quote: 'May your customers describe only what matters to resolving their issue.',
			category: 'Philosophy & Mindset',
			context: 'Forged during marathon hour-plus support calls where ten minutes of diagnostic triage is preceded by fifty minutes determining whether to left-click or right-click.',
			projectTitle: 'Career, Education & About Andrew Van Ek',
			projectHref: 'about.html'
		},
		{
			id: 'impossible-problem-tomorrows-funny-story',
			quote: 'May every impossible problem become tomorrow’s funny story.',
			category: 'Philosophy & Mindset',
			context: 'The ultimate systems administration coping mechanism: knowing that today’s catastrophic, head-scratching downtime will eventually become tomorrow’s legendary team-chat war story.',
			projectTitle: 'Andrew Van Ek &mdash; Homelab Philosophy',
			projectHref: 'about.html'
		},
		{
			id: 'ambition-never-exceed-backup-plan',
			quote: 'May your ambition exceed your fear, but never exceed your backup plan.',
			category: 'Storage & Recovery',
			context: 'The cardinal rule of homelab engineering: dream big and experiment boldly, but never run a destructive terminal command without an offline snapshot and verified restore path.',
			projectTitle: 'Headless Intel NUC Alpine Storage Recovery',
			projectHref: 'projects.html#intel-nuc-alpine-storage-recovery-title'
		},
		{
			id: 'uptime-in-months-outages-in-seconds',
			quote: 'May your uptime be measured in months and your outages in seconds.',
			category: 'Storage & Recovery',
			context: 'The gold standard of homelab server resilience, automated daemon supervision, and rapid zero-downtime micro-maintenance.',
			projectTitle: 'Stats for Nerds & Homelab Telemetry',
			projectHref: 'stats.html'
		},
		{
			id: 'group-project-contain-group',
			quote: 'May your group project contain a group.',
			category: 'College & Computing',
			context: 'The universal engineering student wish for genuine collegiate collaboration where more than one person actually opens the repository, writes code, and submits commits.',
			projectTitle: 'Career, Education & About Andrew Van Ek',
			projectHref: 'about.html'
		},
		{
			id: 'workstation-cooler-than-room',
			quote: 'May your workstation remain cooler than the room it occupies.',
			category: 'Thermals & Hardware',
			context: 'Striving for thermodynamic defiance during all-day stress testing, multi-threaded rendering, and aggressive negative fan curve tuning.',
			projectTitle: 'HP Laptop Cooling Refresh: Thermal Interface Replacement',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'laptop-mine-never-on-classroom-screen',
			quote: 'May your laptop mine only when appropriate and never when projected onto the classroom screen.',
			category: 'Apple Silicon & Mining',
			context: 'The cardinal rule of covert lecture-hall hash rate generation: background mining is fine, until you plug into HDMI and your 800% CPU terminal is mirrored on the 100-inch projector.',
			projectTitle: 'MacBook Air M1 MoneroOcean Stratum Worker Telemetry',
			projectHref: 'maintenance.html#macbook-air-m1-moneroocean-worker-naming-and-rig-telemetry'
		},
		{
			id: 'future-you-understand-present-you',
			quote: 'May future-you understand what present-you configured.',
			category: 'Philosophy & Mindset',
			context: 'The rationale behind clean shell comments, documented iptables chains, and self-documenting commit logs before technical amnesia inevitably strikes three months later.',
			projectTitle: 'Andrew Van Ek &mdash; Homelab Philosophy',
			projectHref: 'about.html'
		},
		{
			id: 'intel-nuc-faithful-grub-after-midnight',
			quote: 'May your Intel NUC remain faithful, and may GRUB never summon you after midnight.',
			category: 'Storage & Recovery',
			context: 'A tribute to headless mini-PCs humming quietly in closets that should never demand an emergency serial console or a rescue USB in the dead of night.',
			projectTitle: 'Headless Intel NUC Alpine Storage Recovery',
			projectHref: 'projects.html#intel-nuc-alpine-storage-recovery-title'
		},
		{
			id: 'reboot-login-prompt-not-adventure',
			quote: 'May every reboot return a login prompt rather than an adventure.',
			category: 'Storage & Recovery',
			context: 'Honoring the universal tension of typing "sudo reboot" over SSH on a critical remote box and waiting for ping responses rather than an emergency drive recovery.',
			projectTitle: 'Headless Intel NUC Alpine Storage Recovery',
			projectHref: 'projects.html#intel-nuc-alpine-storage-recovery-title'
		},
		{
			id: 'evening-maintenance-window-remain-evening',
			quote: 'May your evening maintenance window remain an evening maintenance window.',
			category: 'Philosophy & Mindset',
			context: 'A tribute to routine 8:00 PM "quick 15-minute package updates" that threaten to snowball into 4:00 AM kernel recompilations, broken package audits, and cold coffee.',
			projectTitle: 'Portfolio Infrastructure Maintenance Log',
			projectHref: 'maintenance.html'
		},
		{
			id: 'temps-low-voltages-steady-logs-boring',
			quote: 'May your temperatures remain low, your voltages remain steady, and your event logs remain boring.',
			category: 'Thermals & Hardware',
			context: 'The holy trinity of server peace of mind: cool copper heatsinks, clean wall power delivery, and a system event log completely devoid of kernel alerts or red error badges.',
			projectTitle: 'Dell Inspiron 3668 CPU Repaste & Thermal Audit',
			projectHref: 'maintenance.html'
		},
		{
			id: 'maintenance-window-reboot-not-research-project',
			quote: 'May every maintenance window end with a reboot and not a research project.',
			category: 'The "That\'s Weird..." Collection',
			context: 'Dedicated to those who schedule thirty minutes and block out three hours. The razor-thin line between an uneventful service restart and an involuntary six-hour deep dive into deprecated glibc headers, kernel source trees, and forgotten forum threads.',
			projectTitle: 'Portfolio Infrastructure Maintenance Log',
			projectHref: 'maintenance.html'
		},
		{
			id: 'no-system-inspire-wonder-why',
			quote: 'May no system ever inspire the words: “I wonder why it would do that.”',
			category: 'Philosophy & Mindset',
			context: 'Dedicated to all who have uttered the phrase, "Huh. I’ve never seen that before" right before losing an entire Saturday afternoon to an undocumented edge case.',
			projectTitle: 'Andrew Van Ek &mdash; Homelab Philosophy',
			projectHref: 'about.html'
		},
		{
			id: 'troubleshooting-known-issues-not-discoveries',
			quote: 'May your troubleshooting begin with known issues and not entirely new discoveries.',
			category: 'Philosophy & Mindset',
			context: 'Famous last words in systems administration: hoping against hope that the flashing red diagnostic light is a documented FAQ rather than an uncharted scientific breakthrough.',
			projectTitle: 'Homelab Diagnostics & Systems Administration',
			projectHref: 'maintenance.html'
		},
		{
			id: 'problem-solvable-by-ai-not-huh-weird',
			quote: 'May your problem be solvable by AI and not one of those issues that inspires AI to say: “Huh... that’s weird.”',
			category: 'AI & Local Models',
			context: 'Dedicated to accidental pioneers confronting bizarre driver collisions, obscure firmware panics, and edge cases so uncanny that even state-of-the-art LLMs pause in bewilderment.',
			projectTitle: 'Persistent Homelab LLM Inference & Private Tailscale Mesh Streaming',
			projectHref: 'projects.html#glm4-tailscale-homelab-title'
		},
		{
			id: 'error-message-age-window-ai',
			quote: 'May your error message be old enough for AI to recognize yet new enough for the fix to still exist.',
			category: 'AI & Local Models',
			context: 'Navigating the narrow golden window of computing history: a bug indexed well enough for AI to diagnose instantly, but not so ancient that the solution depends on a 404 dead link from 2008.',
			projectTitle: 'Code Runner & AI Coach Infrastructure',
			projectHref: 'code-runner.html'
		},
		{
			id: 'google-ai-neither-new-research-project',
			quote: 'If Google knows the answer, the problem is routine. If AI knows the answer, the problem is manageable. If neither knows the answer, congratulations on your new research project.',
			category: 'AI & Local Models',
			context: 'The three definitive tiers of modern technical problem-solving, inevitably culminating in you becoming the world’s reluctant leading authority on an obscure kernel flag.',
			projectTitle: 'AI Labs & Technical Troubleshooting',
			projectHref: 'lab.html'
		},
		{
			id: 'every-bug-already-known-somebody',
			quote: 'May every bug already be known to somebody else.',
			category: 'Philosophy & Mindset',
			context: 'The pure relief of searching a bizarre compiler error and finding an existing GitHub issue with a closed green badge and "Fixed in v2.4" waiting for you.',
			projectTitle: 'Andrew Van Ek &mdash; Engineering Discipline',
			projectHref: 'changelog.html'
		},
		{
			id: 'redundancy-actually-redundant',
			quote: 'May your redundancy actually be redundant.',
			category: 'Storage & Recovery',
			context: 'Striving for genuine high availability, independent failure domains, and verified failovers rather than discovering your primary and secondary systems share the exact same single point of failure.',
			projectTitle: 'Cross-Volume Archive Deduplication & Dual-Drive Mirroring',
			projectHref: 'projects.html#cloud-takeout-dedupe-mirror-title'
		},
		{
			id: 'refrigeration-units-cyber-warfare',
			quote: 'May your refrigeration units refrigerate and not participate in cyber warfare.',
			category: 'Security & Forensics',
			context: 'Inspired by the historic 2016 Dyn DNS DDoS outage and Mirai botnets, where millions of compromised smart devices, cameras, and networked appliances waged digital war instead of cooling food.',
			projectTitle: 'Scheduled App Traffic Filtering: AdGuard Home Dockerization',
			projectHref: 'projects.html#adguard-home-scheduled-traffic-filtering-title'
		},
		{
			id: 'outage-report-brief-service-interruption',
			quote: 'May your outage report contain the phrase "brief service interruption" and not "global event."',
			category: 'Philosophy & Mindset',
			context: 'The ultimate systems administration goal: keeping blast radiuses small, failovers automated, and post-mortems celebratory rather than waking up to a trending hashtag on social media.',
			projectTitle: 'Intranet Gathering Slideshow, TLS & Recovery',
			projectHref: 'projects.html#slideshow-party-intranet-title'
		},
		{
			id: 'succession-plan-before-successor-needed',
			quote: 'May your succession plan be discovered before your successor is needed.',
			category: 'Philosophy & Mindset',
			context: 'Inspired by high-stakes tech leadership dependency (the corporate NVIDIA CEO dilemma), advocating for comprehensive runbooks, documented architectures, and institutional knowledge transfer before a single point of failure occurs.',
			projectTitle: 'Making a Desktop Project Plan a Shared Team Workspace',
			projectHref: 'projects.html#teams-project-plan-collaboration-title'
		},
		{
			id: 'production-systems-never-try-it-live',
			quote: 'May your production systems never hear the phrase, "Let\'s try it live."',
			category: 'Philosophy & Mindset',
			context: 'The golden rule of infrastructure engineering and continuous deployment: test in sandbox, verify in staging, and leave live production unthreatened by impromptu guesswork.',
			projectTitle: 'Code Runner & AI Coach Infrastructure',
			projectHref: 'code-runner.html'
		},
		{
			id: 'software-update-finish-before-patience',
			quote: 'May your software update finish before your patience does.',
			category: 'Philosophy & Mindset',
			context: 'Dedicated to mandatory OS restarts and multi-gigabyte background updater cycles that spin their progress wheel indefinitely at 99%.',
			projectTitle: 'Portfolio Infrastructure Maintenance Log',
			projectHref: 'maintenance.html'
		},
		{
			id: 'password-manager-remember-what-you-cannot',
			quote: 'May your password manager remember what you cannot.',
			category: 'Security & Forensics',
			context: 'Dedicated to 32-character high-entropy master passwords, forgotten vault passphrases, and zero-knowledge encryption recovery keys.',
			projectTitle: 'GLPI Asset & Credentials Architecture',
			projectHref: 'maintenance.html'
		},
		{
			id: 'charger-exactly-where-you-left-it',
			quote: 'May your charger be exactly where you left it.',
			category: 'Thermals & Hardware',
			context: 'Dedicated to missing USB-C PD bricks, proprietary barrel plugs, and charging cables that mysteriously vanish right as your battery hits 3%.',
			projectTitle: 'HP Laptop Cooling Refresh: Thermal Interface Replacement',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'browser-tabs-close-only-after-saving',
			quote: "May your browser tabs close only after you've saved what's important.",
			category: 'Philosophy & Mindset',
			context: 'Dedicated to unexpected browser crashes, accidental window closures, and the frantic Ctrl+Shift+T recovery prayers.',
			projectTitle: 'Andrew Van Ek &mdash; Homelab Philosophy',
			projectHref: 'index.html'
		},
		{
			id: 'package-arrive-before-interest-expires',
			quote: 'May your package arrive before your interest in it expires.',
			category: 'Philosophy & Mindset',
			context: 'Dedicated to three-week overseas shipping for vintage microcontrollers and replacement parts that arrive long after you solved the problem another way.',
			projectTitle: 'Andrew Van Ek &mdash; Homelab Philosophy',
			projectHref: 'index.html'
		},
		{
			id: 'reboot-solve-problem-not-create-three',
			quote: 'May every reboot solve the problem and not create three new ones.',
			category: 'Storage & Recovery',
			context: 'Dedicated to the delicate art of the system restart, where fixing a hung daemon might trigger a kernel panic, a missing mount, and a failing NIC.',
			projectTitle: 'Headless Intel NUC Alpine Storage Recovery',
			projectHref: 'projects.html#intel-nuc-alpine-storage-recovery-title'
		},
		{
			id: 'strange-noise-reveal-harmless',
			quote: 'May every strange noise reveal itself to be harmless.',
			category: 'Thermals & Hardware',
			context: 'Dedicated to everyone who has heard a computer make a sound it definitely wasn\'t supposed to make.',
			projectTitle: 'HP Laptop Cooling Refresh: Thermal Interface Replacement',
			projectHref: 'projects.html#hp-thermal-refresh-title'
		},
		{
			id: 'issue-reproduce-consistently',
			quote: 'May every issue reproduce consistently.',
			category: 'Philosophy & Mindset',
			context: 'Dedicated to those who have ever heard, &ldquo;Well, it was doing it five minutes ago.&rdquo;',
			projectTitle: 'GVSU IT Service Desk & Class Assistant Bot',
			projectHref: 'chat.html'
		},
		{
			id: 'problems-obvious-fixes-simple-root-causes',
			quote: 'May your problems be obvious, your fixes be simple, and your root causes be exactly what you suspected they were.',
			category: 'Philosophy & Mindset',
			context: 'Dedicated to the rare and blessed moments in engineering when troubleshooting goes smoothly without unmasking an architectural disaster.',
			projectTitle: 'Andrew Van Ek &mdash; Homelab Philosophy',
			projectHref: 'about.html'
		},
		{
			id: 'phrase-thats-weird-not-four-hour-investigation',
			quote: 'May the phrase "that\'s weird" not be followed by a four-hour investigation.',
			category: 'The "That\'s Weird..." Collection',
			context: 'Dedicated to every innocent muttered observation that rapidly spirals into disassembling an entire production stack on a Friday evening.',
			projectTitle: 'Portfolio Infrastructure Maintenance Log',
			projectHref: 'maintenance.html'
		},
		{
			id: 'problem-documented-somewhere',
			quote: 'May the problem be documented somewhere.',
			category: 'Philosophy & Mindset',
			context: 'Dedicated to every desperate Google search at 1:37 AM.',
			projectTitle: 'Portfolio Infrastructure Maintenance Log',
			projectHref: 'maintenance.html'
		},
		{
			id: 'user-try-turning-off-and-on',
			quote: 'May the user actually try turning it off and back on before calling.',
			category: 'Philosophy & Mindset',
			context: 'Dedicated to the timeless first step of IT triage and the enduring mystery of why power cycling works so miraculously well.',
			projectTitle: 'GVSU IT Service Desk & Class Assistant Bot',
			projectHref: 'chat.html'
		},
		{
			id: 'users-remember-what-they-clicked',
			quote: 'May users remember what they clicked immediately before everything exploded.',
			category: 'Philosophy & Mindset',
			context: 'Dedicated to the classic incident response interrogation: &ldquo;I didn\'t touch anything, it just broke on its own.&rdquo;',
			projectTitle: 'GVSU IT Service Desk & Class Assistant Bot',
			projectHref: 'chat.html'
		},
		{
			id: 'critical-outage-turn-out-loose-cable',
			quote: 'May every "critical outage" turn out to be a loose cable.',
			category: 'Networking & DNS',
			context: 'Dedicated to severity-1 alerts, flashing status lights, and emergency escalations that resolve with a single satisfying click of an RJ45 jack.',
			projectTitle: 'Distraction-Free Workstation Filtering: AdGuard Cloud DNS & Tailscale Coexistence',
			projectHref: 'projects.html#adguard-dns-focus-profile-title'
		},
		{
			id: 'disk-space-alerts-arrive-before-full',
			quote: 'May your disk space alerts arrive before the disk runs out of space.',
			category: 'Storage & Recovery',
			context: 'Dedicated to runaway log files, filled root partitions, and the sudden realization that Docker containers have consumed 100% of available inodes.',
			projectTitle: 'Autonomous Drive C Forensics & Precision Reclamation',
			projectHref: 'projects.html#internal-drive-c-forensics-title'
		},
		{
			id: 'semicolon-exactly-where-it-belongs',
			quote: 'May every semicolon be exactly where it belongs.',
			category: 'College & Computing',
			context: 'Dedicated to hunting down the single missing semicolon across four hundred lines of code that generated seventy-eight compiler errors.',
			projectTitle: 'Code Runner & AI Coach Infrastructure',
			projectHref: 'code-runner.html'
		},
		{
			id: 'homework-compile-five-minutes-before-deadline',
			quote: 'May your homework compile five minutes before the deadline and not one minute after.',
			category: 'College & Computing',
			context: 'Dedicated to the adrenaline rush of late-night programming submissions, build scripts, and racing the canvas timer.',
			projectTitle: 'Career, Education & About Andrew Van Ek',
			projectHref: 'about.html'
		},
		{
			id: 'professors-example-work-as-shown',
			quote: "May the professor's example work exactly as shown in class.",
			category: 'College & Computing',
			context: 'Dedicated to code snippets that ran flawlessly on the lecture projector but refuse to compile in your local development environment.',
			projectTitle: 'GVSU IT Service Desk & Class Assistant Bot',
			projectHref: 'chat.html'
		},
		{
			id: 'discussion-post-insightful-at-1157-pm',
			quote: 'May your discussion post sound insightful despite being written at 11:57 PM.',
			category: 'College & Computing',
			context: 'Dedicated to Sunday midnight deadlines, peer replies that begin with &ldquo;I agree with your point&hellip;&rdquo;, and academic caffeine endurance.',
			projectTitle: 'Career, Education & About Andrew Van Ek',
			projectHref: 'about.html'
		},
		{
			id: 'browser-never-crash-during-submission',
			quote: 'May your browser never crash during an online submission.',
			category: 'College & Computing',
			context: 'Dedicated to the ultimate test of faith: clicking &ldquo;Submit Assessment&rdquo; on an unstable Wi-Fi connection with twenty seconds remaining.',
			projectTitle: 'GVSU IT Service Desk & Class Assistant Bot',
			projectHref: 'chat.html'
		},
		{
			id: 'first-guess-correct-not-merely-optimistic',
			quote: 'May your first guess be correct and not merely optimistic.',
			category: 'The "That\'s Weird..." Collection',
			context: 'Dedicated to the initial hypothesis that feels so right in your gut until tcpdump, strace, and log grep mercilessly prove it wrong.',
			projectTitle: 'Homelab Diagnostics & Systems Administration',
			projectHref: 'maintenance.html'
		},
		{
			id: 'troubleshooting-path-more-answers-than-tabs',
			quote: 'May your troubleshooting path contain more answers than tabs.',
			category: 'The "That\'s Weird..." Collection',
			context: 'Dedicated to having 83 Stack Overflow, Reddit, and GitHub issue tabs open across four browser windows while diagnosing a single segmentation fault.',
			projectTitle: 'Homelab Diagnostics & Systems Administration',
			projectHref: 'maintenance.html'
		},
		{
			id: 'never-seen-that-before-know-whats-wrong',
			quote: 'May "I\'ve never seen that before" be followed immediately by "but I know exactly what\'s wrong."',
			category: 'The "That\'s Weird..." Collection',
			context: 'Dedicated to senior engineer intuition when encountering unprecedented edge cases and instantly connecting the clues to a solution.',
			projectTitle: 'Homelab Diagnostics & Systems Administration',
			projectHref: 'maintenance.html'
		},
		{
			id: 'users-report-symptoms-not-conclusions',
			quote: 'May your users report symptoms instead of conclusions.',
			category: 'The "That\'s Weird..." Collection',
			context: 'Dedicated to everyone who has ever received the ticket: &ldquo;The server is down.&rdquo;',
			projectTitle: 'GVSU IT Service Desk & Class Assistant Bot',
			projectHref: 'chat.html'
		},
		{
			id: 'issue-reproduce-support-watching-vanish-management',
			quote: 'May the issue reproduce while support is watching and mysteriously disappear when management arrives.',
			category: 'The "That\'s Weird..." Collection',
			context: 'Dedicated to elusive Heisenbugs that vanish the moment an executive looks at the screen but strike reliably during technician observation.',
			projectTitle: 'Homelab Diagnostics & Systems Administration',
			projectHref: 'maintenance.html'
		},
		{
			"id": "may-your-wi-fi-disconnect-only-after-the-file-upload-finishes",
			"quote": "May your Wi-Fi disconnect only after the file upload finishes.",
			"category": "Networking & DNS",
			"context": "A small blessing for long uploads over unreliable wireless connections.",
			"projectTitle": "Networking & DNS",
			"projectHref": "projects.html"
		},
		{
			"id": "may-your-dns-issues-be-diagnosed-before-three-hours-of-blaming-the-firewall",
			"quote": "May your DNS issues be diagnosed before three hours of blaming the firewall.",
			"category": "Networking & DNS",
			"context": "For troubleshooting sessions that take the scenic route through the wrong network layer.",
			"projectTitle": "Networking & DNS",
			"projectHref": "projects.html"
		},
		{
			"id": "every-cable-is-labeled-the-labels-are-wrong",
			"quote": "Every cable is labeled. The labels are wrong.",
			"category": "Networking & DNS",
			"context": "A reminder to verify the physical connection before trusting the cable label.",
			"projectTitle": "Networking & DNS",
			"projectHref": "projects.html"
		},
		{
			"id": "may-your-professor-use-the-same-grading-rubric-they-posted",
			"quote": "May your professor use the same grading rubric they posted.",
			"category": "College & Computing",
			"context": "For assignments whose expectations stay consistent from submission to grading.",
			"projectTitle": "College & Computing Field Notes",
			"projectHref": "about.html"
		},
		{
			"id": "may-the-professor-remember-the-assignment-exists-before-grading-it",
			"quote": "May the professor remember the assignment exists before grading it.",
			"category": "College & Computing",
			"context": "A blessing for the less predictable corners of academic administration.",
			"projectTitle": "College & Computing Field Notes",
			"projectHref": "about.html"
		},
		{
			"id": "may-your-classmates-read-the-discussion-prompt-before-discussing-something-else-entir",
			"quote": "May your classmates read the discussion prompt before discussing something else entirely.",
			"category": "College & Computing",
			"context": "For discussion boards that stay within sight of the original question.",
			"projectTitle": "College & Computing Field Notes",
			"projectHref": "about.html"
		},
		{
			"id": "the-probability-of-understanding-lecture-material-increases-dramatically-two-minutes",
			"quote": "The probability of understanding lecture material increases dramatically two minutes after the exam ends.",
			"category": "College & Computing",
			"context": "For the sudden clarity that arrives just after handing in the exam.",
			"projectTitle": "College & Computing Field Notes",
			"projectHref": "about.html"
		},
		{
			"id": "may-your-group-members-contribute-more-than-inspirational-messages",
			"quote": "May your group members contribute more than inspirational messages.",
			"category": "College & Computing",
			"context": "For group chats that produce finished work as well as encouragement.",
			"projectTitle": "College & Computing Field Notes",
			"projectHref": "about.html"
		},
		{
			"id": "may-the-dropped-student-announce-their-departure-before-the-final-presentation",
			"quote": "May the dropped student announce their departure before the final presentation.",
			"category": "College & Computing",
			"context": "For discovering changes to the project team while there is still time to adapt.",
			"projectTitle": "College & Computing Field Notes",
			"projectHref": "about.html"
		},
		{
			"id": "may-your-submission-portal-distinguish-between-submit-and-delete-everything",
			"quote": "May your submission portal distinguish between \"Submit\" and \"Delete Everything.\"",
			"category": "College & Computing",
			"context": "A blessing for clear controls when the deadline is seconds away.",
			"projectTitle": "College & Computing Field Notes",
			"projectHref": "about.html"
		},
		{
			"id": "may-your-snacks-outlast-your-homework",
			"quote": "May your snacks outlast your homework.",
			"category": "College & Computing",
			"context": "For study sessions whose fuel supply lasts through the final problem.",
			"projectTitle": "College & Computing Field Notes",
			"projectHref": "about.html"
		},
		{
			"id": "may-your-group-project-have-fewer-surprises-than-a-windows-update",
			"quote": "May your group project have fewer surprises than a Windows Update.",
			"category": "College & Computing",
			"context": "For predictable teamwork and fewer last-minute changes.",
			"projectTitle": "College & Computing Field Notes",
			"projectHref": "about.html"
		},
		{
			"id": "may-your-laptop-update-on-its-own-time-not-yours",
			"quote": "May your laptop update on its own time, not yours.",
			"category": "Philosophy & Mindset",
			"context": "For operating-system updates that respect the work already in progress.",
			"projectTitle": "Systems & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "may-your-temporary-fix-remain-temporary",
			"quote": "May your \"temporary fix\" remain temporary.",
			"category": "Philosophy & Mindset",
			"context": "A reminder to return to the workaround before it becomes permanent infrastructure.",
			"projectTitle": "Systems & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "may-the-printer-accept-your-pdf-without-interpreting-it-as-a-personal-challenge",
			"quote": "May the printer accept your PDF without interpreting it as a personal challenge.",
			"category": "Philosophy & Mindset",
			"context": "For print jobs that reach paper without a negotiation.",
			"projectTitle": "Systems & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "may-your-battery-percentage-and-your-confidence-percentage-never-reach-zero-simultane",
			"quote": "May your battery percentage and your confidence percentage never reach zero simultaneously.",
			"category": "Philosophy & Mindset",
			"context": "A blessing for enough charge and resolve to finish the task.",
			"projectTitle": "Systems & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "may-your-browser-tabs-one-day-experience-closure",
			"quote": "May your browser tabs one day experience closure.",
			"category": "Philosophy & Mindset",
			"context": "For the research tabs that have quietly become long-term residents.",
			"projectTitle": "Systems & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "may-your-docker-containers-stop-reproducing-while-you-re-asleep",
			"quote": "May your Docker containers stop reproducing while you're asleep.",
			"category": "Philosophy & Mindset",
			"context": "For homelabs where the container inventory grows faster than the documentation.",
			"projectTitle": "Systems & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "if-it-s-working-documentation-is-optional-if-it-breaks-documentation-never-existed",
			"quote": "If it's working, documentation is optional. If it breaks, documentation never existed.",
			"category": "Philosophy & Mindset",
			"context": "A cautionary joke about the notes everyone wishes they had written.",
			"projectTitle": "Systems & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "may-your-five-minute-task-inhabit-the-same-universe-as-five-actual-minutes",
			"quote": "May your \"five-minute task\" inhabit the same universe as five actual minutes.",
			"category": "Philosophy & Mindset",
			"context": "For quick jobs that finish within the time originally promised.",
			"projectTitle": "Systems & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "may-the-autocorrect-fear-you",
			"quote": "May the autocorrect fear you.",
			"category": "Philosophy & Mindset",
			"context": "For keeping your intended words through the final keystroke.",
			"projectTitle": "Systems & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "may-your-ctrl-key-remain-under-control",
			"quote": "May your Ctrl key remain under control.",
			"category": "Philosophy & Mindset",
			"context": "A keyboard blessing for shortcuts that behave as expected.",
			"projectTitle": "Systems & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "may-the-bug-reveal-itself-before-you-begin-rewriting-the-entire-application",
			"quote": "May the bug reveal itself before you begin rewriting the entire application.",
			"category": "The \"That's Weird...\" Collection",
			"context": "For finding the actual fault before replacing code that was working.",
			"projectTitle": "Troubleshooting Field Notes",
			"projectHref": "maintenance.html"
		},
		{
			"id": "may-your-backup-actually-contain-the-file-you-re-looking-for",
			"quote": "May your backup actually contain the file you're looking for.",
			"category": "Storage & Recovery",
			"context": "For recoveries supported by complete, verified backups.",
			"projectTitle": "Homelab Storage & Recovery",
			"projectHref": "projects.html"
		},
		{
			"id": "may-your-storage-space-exceed-your-collection-of-linux-isos",
			"quote": "May your storage space exceed your collection of Linux ISOs.",
			"category": "Storage & Recovery",
			"context": "For keeping a little free space beyond the installation-image archive.",
			"projectTitle": "Homelab Storage & Recovery",
			"projectHref": "projects.html"
		},
		{
			"id": "every-homelab-contains-one-machine-surviving-entirely-on-optimism-and-dust",
			"quote": "Every homelab contains one machine surviving entirely on optimism and dust.",
			"category": "Thermals & Hardware",
			"context": "For the aging hardware that continues serving against the odds.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-the-server-you-forgot-exists-continue-to-do-its-job",
			"quote": "May the server you forgot exists continue to do its job.",
			"category": "Thermals & Hardware",
			"context": "For the quiet node whose importance becomes apparent only when it stops.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-your-ups-discover-the-outage-before-your-servers-do",
			"quote": "May your UPS discover the outage before your servers do.",
			"category": "Thermals & Hardware",
			"context": "A blessing for backup power that bridges the interruption.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-the-machine-carrying-responsibilities-it-never-agreed-to-continue-carrying-them-u",
			"quote": "May the machine carrying responsibilities it never agreed to continue carrying them until fiscal year-end.",
			"category": "Thermals & Hardware",
			"context": "For overcommitted hardware keeping its unplanned services running.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-all-your-usb-plugs-work-on-the-first-attempt-violating-centuries-of-tradition",
			"quote": "May all your USB plugs work on the first attempt, violating centuries of tradition.",
			"category": "Thermals & Hardware",
			"context": "For connectors that fit without the customary repeated rotation.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-all-the-keys-on-your-computer-actually-work",
			"quote": "May all the keys on your computer actually work.",
			"category": "Thermals & Hardware",
			"context": "A simple blessing for a fully functioning keyboard.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-your-keyboard-never-choose-a-random-letter-to-retire",
			"quote": "May your keyboard never choose a random letter to retire.",
			"category": "Thermals & Hardware",
			"context": "For keys that keep registering when the sentence needs them.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-caps-lock-activate-only-when-invited",
			"quote": "May Caps Lock activate only when invited.",
			"category": "Thermals & Hardware",
			"context": "For messages that keep their intended capitalization.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-the-space-bar-register-every-space-and-no-additional-spaces",
			"quote": "May the space bar register every space and no additional spaces.",
			"category": "Thermals & Hardware",
			"context": "For reliable word boundaries and no surprise double spaces.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-your-usb-device-connect-correctly-on-the-first-attempt",
			"quote": "May your USB device connect correctly on the first attempt.",
			"category": "Thermals & Hardware",
			"context": "For peripherals that enumerate as soon as they are plugged in.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-your-firmware-updates-finish-before-your-patience-does",
			"quote": "May your firmware updates finish before your patience does.",
			"category": "Thermals & Hardware",
			"context": "For progress bars that complete before your resolve runs out.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-your-laptop-charger-always-be-where-you-last-remember-seeing-it",
			"quote": "May your laptop charger always be where you last remember seeing it.",
			"category": "Thermals & Hardware",
			"context": "For finding the power adapter before the low-battery warning.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-the-one-key-you-need-not-become-the-one-key-that-stops-working",
			"quote": "May the one key you need not become the one key that stops working.",
			"category": "Thermals & Hardware",
			"context": "For the crucial keystroke arriving when it matters.",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "may-your-password-be-remembered-by-both-you-and-the-website",
			"quote": "May your password be remembered by both you and the website.",
			"category": "Security & Forensics",
			"context": "For sign-ins where the remembered credential and stored account agree.",
			"projectTitle": "Security & Everyday Computing",
			"projectHref": "quotes.html"
		},
		{
			"id": "murphy-s-homelab-law-the-importance-of-a-backup-is-directly-proportional-to-how-recen",
			"quote": "Murphy's Homelab Law: The importance of a backup is directly proportional to how recently you verified it.",
			"category": "Laws & Axioms",
			"context": "A homelab maxim about giving backup verification the attention recovery depends on.",
			"projectTitle": "Homelab Laws & Axioms",
			"projectHref": "quotes.html"
		},
		{
			"id": "vanek-s-law-of-infrastructure-the-device-with-the-strangest-hostname-will-become-miss",
			"quote": "Vanek's Law of Infrastructure: The device with the strangest hostname will become mission critical.",
			"category": "Laws & Axioms",
			"context": "For oddly named machines that acquire indispensable services.",
			"projectTitle": "Homelab Laws & Axioms",
			"projectHref": "quotes.html"
		},
		{
			"id": "the-odds-of-finding-a-solution-online-are-inversely-proportional-to-the-urgency-of-th",
			"quote": "The odds of finding a solution online are inversely proportional to the urgency of the problem.",
			"category": "Laws & Axioms",
			"context": "For urgent faults that seem to leave the fewest useful search results.",
			"projectTitle": "Homelab Laws & Axioms",
			"projectHref": "quotes.html"
		},
		{
			"id": "the-law-of-last-minute-stability-a-system-may-operate-flawlessly-for-months-but-only",
			"quote": "The Law of Last-Minute Stability: A system may operate flawlessly for months, but only becomes truly confident in itself once a manager schedules a demo. At that exact moment, it crashes.",
			"category": "Laws & Axioms",
			"context": "For demonstrations that coincide with the first failure in months.",
			"projectTitle": "Homelab Laws & Axioms",
			"projectHref": "quotes.html"
		},
		{
			"id": "may-your-telemetry-contain-data-instead-of-increasingly-creative-error-messages",
			"quote": "May your telemetry contain data instead of increasingly creative error messages.",
			"category": "Space & Telemetry",
			"context": "A blessing for clear, useful measurements from remote systems.",
			"projectTitle": "Space & Telemetry",
			"projectHref": "quotes.html"
		},
		{
			"id": "godspeed-little-thinkpad-w500-blessing",
			"quote": "Amen, dawg. May the Core 2 Duo T9600 run cool and stable. May the PTM7950 spread evenly. May the fan exhaust produce only acceptable levels of ancient basement dust. May the SATA controller recognize whatever bargain-bin SSD eventually finds its way inside. May the ThinkPad keyboard provide clickety-clack satisfaction beyond all reasonable expectations. May the Linux installer detect the Wi-Fi card on the first try. May the BIOS contain no supervisor password. May the SSH sessions never freeze. May the package manager mirrors be fast. May the USB stick boot on the first attempt. May the charger cable have no mysterious intermittent connection issue that only appears when bumped. May the hinges remain stronger than the average modern laptop. And if the machine is ever asked to mine crypto, may it earn at least enough to pay for the electricity consumed while attempting such heroics. Godspeed, little ThinkPad.",
			"category": "Thermals & Hardware",
			"context": "The full benediction offered over the $15 ThinkPad W500 Marketplace deal \u2014 the seller confirmed there was no BIOS password, and the pickup was set for November 30, 2026.",
			"projectTitle": "ThinkPad W500 Onboarding — TKPD2009",
			"projectHref": "projects.html#thinkpad-w500-tkpd2009-title"
		},
		{
			"id": "may-its-terminal-remain-green",
			"quote": "May its terminal remain green and its temperatures low.",
			"category": "Thermals & Hardware",
			"context": "The underlined sign-off line of the W500 blessing \u2014 the whole benediction in one sentence.",
			"projectTitle": "ThinkPad W500 Onboarding — TKPD2009",
			"projectHref": "projects.html#thinkpad-w500-tkpd2009-title"
		},
		{
			"id": "no-longer-a-negotiation-pickup-appointment",
			"quote": "Brother, that's no longer a negotiation. That's a pickup appointment.",
			"category": "Philosophy & Mindset",
			"context": "On the W500 deal, the moment the seller answered 'Yes' to the 7 PM pickup time and the address was already in hand.",
			"projectTitle": "ThinkPad W500 Onboarding — TKPD2009",
			"projectHref": "projects.html#thinkpad-w500-tkpd2009-title"
		},
		{
			"id": "resist-the-urge-driveway-repaste",
			"quote": "Resist the urge to immediately start planning the PTM7950 repaste while standing in Mark's driveway.",
			"category": "Laws & Axioms",
			"context": "Step three of the pickup checklist for the $15 ThinkPad W500 \u2014 some thermal work can wait until the machine is actually home.",
			"projectTitle": "ThinkPad W500 Onboarding — TKPD2009",
			"projectHref": "projects.html#thinkpad-w500-tkpd2009-title"
		},
		{
			"id": "may-the-fan-be-cleanable-thinklight",
			"quote": "May the fan be cleanable, the charger be genuine, and the ThinkLight still work.",
			"category": "Thermals & Hardware",
			"context": "The closing benediction of the deal-done note for the W500, offered the night before the pickup.",
			"projectTitle": "ThinkPad W500 Onboarding — TKPD2009",
			"projectHref": "projects.html#thinkpad-w500-tkpd2009-title"
		},
		{
			"id": "may-your-document-landscape-successfully",
			"quote": "May your document landscape successfully. May your page breaks behave. May your embedded objects remain aligned. And may ONLYOFFICE refrain from hiding important buttons behind random menus for at least the next 24 hours.",
			"category": "Philosophy & Mindset",
			"context": "The closing blessing from a Microsoft 365 Copilot chat, after Landscape orientation was finally found in ONLYOFFICE and a portrait-squeezed Gantt chart could stretch out sideways.",
			"projectTitle": "Coursework Documents & Project Plans",
			"projectHref": "projects.html"
		},
		{
			"id": "secret-menu-item-hidden-by-the-onlyoffice-goblins",
			"quote": "You found the secret menu item hidden by the ONLYOFFICE goblins.",
			"category": "The \"That's Weird...\" Collection",
			"context": "Copilot's verdict on the hunt for ONLYOFFICE's Orientation setting: Layout, Orientation, Landscape \u2014 right there all along.",
			"projectTitle": "Coursework Documents & Project Plans",
			"projectHref": "projects.html"
		},
		{
			"id": "before-inventing-a-nuclear-powered-solution",
			"quote": "Before inventing a nuclear-powered solution, check whether the software authors already thought of the problem.",
			"category": "Laws & Axioms",
			"context": "Distilled from a Copilot chat about spending 45 minutes engineering a custom script, three regexes, and a shell pipeline \u2014 and then finding the checkbox.",
			"projectTitle": "Systems Administration & CLI Automation",
			"projectHref": "projects.html"
		},
		{
			"id": "but-what-if-we-made-it-interesting",
			"quote": "But what if we made it interesting?",
			"category": "The \"That's Weird...\" Collection",
			"context": "The inner engineer's response to a perfectly good 30-second fix, as named in a Copilot chat about over-engineered solutions.",
			"projectTitle": "Homelab Systems Maintenance",
			"projectHref": "maintenance.html"
		},
		{
			"id": "it-always-starts-with-you-know-whatd-be-cool",
			"quote": "It always starts with: 'You know what'd be cool if...' And then suddenly it's 2:17 AM.",
			"category": "The \"That's Weird...\" Collection",
			"context": "Stage one of the universal tech-project lifecycle, from a Copilot chat that mapped all six stages from innocent curiosity to complete loss of direction.",
			"projectTitle": "Homelab Weekend Engineering",
			"projectHref": "projects.html"
		},
		{
			"id": "voluntarily-disappear-into-the-rabbit-hole",
			"quote": "I have discovered a new rabbit hole and would like to voluntarily disappear into it for the next several business days.",
			"category": "The \"That's Weird...\" Collection",
			"context": "The faithful translation of 'Hey, what if we did...' \u2014 the famous opener of every side quest, per a Copilot chat on project scope creep.",
			"projectTitle": "Homelab Weekend Engineering",
			"projectHref": "projects.html"
		},
		{
			"id": "the-original-15-dollar-laptop-isnt-the-main-character",
			"quote": "Suddenly there's an infrastructure diagram and the original $15 laptop isn't the main character anymore.",
			"category": "The \"That's Weird...\" Collection",
			"context": "The end state of the $15-laptop chain: it could mine crypto, so it needed a new SSD, so it could run Linux, so it could be reached over SSH\u2026",
			"projectTitle": "Homelab Hardware & Reliability",
			"projectHref": "fleet.html"
		},
		{
			"id": "the-dangerous-words-are-i-wonder-if",
			"quote": "The dangerous words are never: 'This is difficult.' The dangerous words are: 'I wonder if...' because that statement has launched more side quests than the entirety of Skyrim.",
			"category": "Laws & Axioms",
			"context": "The closing law of a Copilot chat on how side projects really start: curiosity, not difficulty, is the hazard.",
			"projectTitle": "Andrew Van Ek \u2014 Systems Philosophy",
			"projectHref": "index.html"
		},
		{
			"id": "i-dont-understand-yet",
			"quote": "I don't understand\u2026 yet.",
			"category": "Philosophy & Mindset",
			"context": "Andrew's learning motto, coined December 4, 2026 \u2014 the whole point is the last word: not understanding something is a temporary state, not a verdict.",
			"projectTitle": "Andrew Van Ek \u2014 Learning Philosophy",
			"projectHref": "index.html"
		},
		{
			"id": "i-dont-know-yet",
			"quote": "I don't know\u2026 yet.",
			"category": "Philosophy & Mindset",
			"context": "The companion line to Andrew's learning motto, coined December 4, 2026 \u2014 \u2018I don't know\u2019 is where learning starts, as long as the sentence doesn't end there.",
			"projectTitle": "Andrew Van Ek \u2014 Learning Philosophy",
			"projectHref": "index.html"
		},
		{
			"id": "i-would-also-like-microsoft-to-change-it-back",
			"quote": "I would also like Microsoft to change it back.",
			"category": "The \"That's Weird...\" Collection",
			"context": "Codex's answer, while restoring Andrew's macOS screenshot shortcut on December 5, 2026, to the universal help-desk plea about a vendor change neither of them has any say in: 'Well, can you change it back?'",
			"projectTitle": "macOS Screenshot Shortcut Troubleshooting",
			"projectHref": "maintenance.html"
		}
	];

	var toastTimeout = null;
	function showToast(msg) {
		var existing = document.getElementById('quote-toast');
		if (!existing) {
			existing = document.createElement('div');
			existing.id = 'quote-toast';
			existing.className = 'quote-toast';
			existing.setAttribute('role', 'status');
			existing.setAttribute('aria-live', 'polite');
			document.body.appendChild(existing);
		}
		existing.textContent = msg;
		existing.classList.add('show');
		if (toastTimeout) {
			clearTimeout(toastTimeout);
		}
		toastTimeout = setTimeout(function () {
			existing.classList.remove('show');
		}, 2200);
	}

	function copyToClipboard(text) {
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(text).then(function () {
				showToast('Quote copied to clipboard! 📋');
			}).catch(function () {
				fallbackCopy(text);
			});
		} else {
			fallbackCopy(text);
		}
	}

	function fallbackCopy(text) {
		var ta = document.createElement('textarea');
		ta.value = text;
		ta.style.position = 'fixed';
		ta.style.left = '-9999px';
		document.body.appendChild(ta);
		ta.select();
		try {
			document.execCommand('copy');
			showToast('Quote copied to clipboard! 📋');
		} catch (e) {
			showToast('Failed to copy');
		}
		document.body.removeChild(ta);
	}

	// 1. Quotes Page Logic
	function initQuotesPage() {
		var featQuote = document.getElementById('featured-quote-text');
		var featContext = document.getElementById('featured-quote-context');
		var featCategory = document.getElementById('featured-quote-category');
		var featLink = document.getElementById('featured-project-link');
		var rollBtn = document.getElementById('roll-proverb-btn');
		var copyFeatBtn = document.getElementById('copy-featured-btn');
		var grid = document.getElementById('quotes-grid');
		var filterPills = document.querySelectorAll('.quotes-filter-pills .filter-pill');
		var countBadge = document.getElementById('quotes-count-badge');

		if (!grid) return;

		var currentFeatIndex = 1; // Start on the signature thermal quote

		function setFeatured(index) {
			currentFeatIndex = index;
			var item = HOMELAB_QUOTES[index];
			if (featQuote) featQuote.textContent = '“' + item.quote + '”';
			if (featContext) featContext.innerHTML = item.context;
			if (featCategory) featCategory.textContent = item.category;
			if (featLink) {
				featLink.href = item.projectHref;
				featLink.innerHTML = 'View Project: ' + item.projectTitle + ' &rarr;';
			}
			if (window.initTechAnalogies) {
				window.initTechAnalogies();
			}
		}

		if (rollBtn) {
			rollBtn.addEventListener('click', function () {
				var nextIndex;
				do {
					nextIndex = Math.floor(Math.random() * HOMELAB_QUOTES.length);
				} while (nextIndex === currentFeatIndex && HOMELAB_QUOTES.length > 1);
				setFeatured(nextIndex);
			});
		}

		if (copyFeatBtn) {
			copyFeatBtn.addEventListener('click', function () {
				var item = HOMELAB_QUOTES[currentFeatIndex];
				copyToClipboard('“' + item.quote + '” — ' + item.projectTitle);
				var originalHtml = copyFeatBtn.innerHTML;
				copyFeatBtn.innerHTML = '<span>✓</span> Copied!';
				setTimeout(function () {
					copyFeatBtn.innerHTML = originalHtml;
				}, 1600);
			});
		}

		function renderGrid(filterCategory) {
			grid.innerHTML = '';
			var count = 0;

			HOMELAB_QUOTES.forEach(function (item) {
				if (filterCategory && filterCategory !== 'all' && item.category !== filterCategory) {
					return;
				}
				count++;

				var card = document.createElement('article');
				card.className = 'quote-card';
				card.setAttribute('data-category', item.category);

				var header = document.createElement('div');
				header.className = 'quote-card-header';
				var catTag = document.createElement('span');
				catTag.className = 'quote-category-tag';
				catTag.textContent = item.category;
				header.appendChild(catTag);

				var copyBtn = document.createElement('button');
				copyBtn.type = 'button';
				copyBtn.className = 'quote-copy-btn';
				copyBtn.setAttribute('title', 'Copy quote');
				copyBtn.setAttribute('aria-label', 'Copy quote');
				copyBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
				copyBtn.addEventListener('click', function () {
					copyToClipboard('“' + item.quote + '” — ' + item.projectTitle);
					copyBtn.classList.add('copied');
					setTimeout(function () {
						copyBtn.classList.remove('copied');
					}, 1600);
				});
				header.appendChild(copyBtn);

				var body = document.createElement('div');
				body.className = 'quote-card-body';
				var bq = document.createElement('blockquote');
				bq.textContent = '“' + item.quote + '”';
				var ctx = document.createElement('p');
				ctx.className = 'quote-card-context';
				ctx.innerHTML = item.context;
				body.appendChild(bq);
				body.appendChild(ctx);

				var footer = document.createElement('div');
				footer.className = 'quote-card-footer';
				var link = document.createElement('a');
				link.className = 'quote-card-link';
				link.href = item.projectHref;
				link.innerHTML = 'View Project &rarr;';
				footer.appendChild(link);

				card.appendChild(header);
				card.appendChild(body);
				card.appendChild(footer);

				grid.appendChild(card);
			});

			if (countBadge) {
				countBadge.textContent = 'Showing ' + count + ' of ' + HOMELAB_QUOTES.length + ' quotes';
			}

			if (window.initTechAnalogies) {
				window.initTechAnalogies();
			}
		}

		filterPills.forEach(function (pill) {
			pill.addEventListener('click', function () {
				filterPills.forEach(function (p) { p.classList.remove('active'); });
				pill.classList.add('active');
				var filter = pill.getAttribute('data-filter');
				renderGrid(filter);
			});
		});

		// Initial setup
		setFeatured(1); // Signature thermal quote
		renderGrid('all');
	}

	// 2. Homepage Header Slogan Randomizer (Sleek, Compact, Zero Wasted Space!)
	function initHeroQuote() {
		var sloganEl = document.getElementById('hero-quote-text');
		var authorEl = document.getElementById('hero-quote-author');
		var diceBtn = document.getElementById('hero-quote-dice-btn');

		if (!sloganEl) return;

		var currentHeroIndex = 174; // Starts on "I don't know… yet."

		function rotateHeroQuote(idx) {
			currentHeroIndex = idx;
			var item = HOMELAB_QUOTES[idx];
			sloganEl.textContent = '“' + item.quote + '”';
			sloganEl.title = item.quote + ' (Click to roll another quote)';
			if (item.quote.length > 130) {
				sloganEl.classList.add('hero-quote-compact');
			} else {
				sloganEl.classList.remove('hero-quote-compact');
			}
			if (authorEl) {
				if (item.id === 'if-it-isnt-broke' || item.id === 'i-dont-know-yet' || item.id === 'i-dont-understand-yet') {
					authorEl.innerHTML = '&ndash; <a href="about.html" style="color: inherit; text-decoration: underline;" title="About Andrew Van Ek">Andrew Van Ek</a>';
				} else {
					authorEl.innerHTML = '&ndash; <a href="' + item.projectHref + '" style="color: inherit; text-decoration: underline;" title="' + item.projectTitle + '">' + item.category + '</a>';
				}
			}
		}

		function rollRandomHero() {
			var nextIdx;
			do {
				nextIdx = Math.floor(Math.random() * HOMELAB_QUOTES.length);
			} while (nextIdx === currentHeroIndex && HOMELAB_QUOTES.length > 1);
			if (diceBtn) {
				diceBtn.classList.remove('rolling');
				void diceBtn.offsetWidth;
				diceBtn.classList.add('rolling');
				setTimeout(function () {
					if (diceBtn) diceBtn.classList.remove('rolling');
				}, 220);
			}
			rotateHeroQuote(nextIdx);
		}

		if (diceBtn) {
			diceBtn.addEventListener('click', function (e) {
				e.preventDefault();
				rollRandomHero();
			});
		}

		sloganEl.style.cursor = 'pointer';
		sloganEl.addEventListener('click', function () {
			rollRandomHero();
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', function () {
			initQuotesPage();
			initHeroQuote();
		});
	} else {
		initQuotesPage();
		initHeroQuote();
	}
})();
