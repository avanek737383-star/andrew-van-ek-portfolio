/* Fleet & Salvage Architecture Hub Interactivity */

document.addEventListener('DOMContentLoaded', () => {
	initNodeFleetData();
	initViewportInteractivity();
	initNodeFilter();
	initRoiCalculator();
});

// Telemetry & Hardware Node Dictionary (11 Nodes, updated Dec 18, 2026)
const FLEET_DATA = {
	'printer': {
		tag: 'HL-PERIPH-01-HPPRINT',
		title: 'Black HP Printer (Side Shelf, Below the Switches)',
		os: 'Embedded RTOS / IPP Everywhere / CUPS v2.4.x',
		power: '~3.2 W (Sleep) / ~28 W (Active)',
		uptime: 'Side Shelf · Lower Tier, Below Switches',
		status: 'ONLINE',
		workloads: 'Automated physical log sheet printing, diagnostic telemetry summary dumps, QR-code asset tag generation, local network printing for all subnet VLANs via CUPS.',
		salvage: 'Active domestic multifunction printer residing on the bottom tier of the secondary shelf unit; fully networked and operational for homelab and personal print jobs via CUPS.',
		glpi: {
			tag: 'HL-PERIPH-01-HPPRINT',
			cat: 'Peripherals / Print & Imaging',
			state: 'In Production / Auxiliary',
			depr: 'Active Domestic Asset',
			service: '2026-11-21 (Cleaned & Calibrated)',
			net: '802.11b/g/n Wi-Fi (CUPS Mesh Spooler)'
		}
	},
	'switch': {
		tag: 'HL-NET-01-SWITCH',
		title: 'Two Stacked TP-Link Switches (Side Shelf)',
		os: 'SwitchOS / Layer 2 Managed VLAN Firmware',
		power: '~6.5 W',
		uptime: 'Secondary Right Shelf Tier (Rotated)',
		status: 'ONLINE',
		workloads: 'Wired backbone for the whole rack: two stacked TP-Link switches with yellow patch cables (photographed Dec 18, 2026) connecting the OptiPlex, NUC, Dell, Mac, and FREEHPGAMER.',
		salvage: 'Stacked pair on the dark-wood side shelf above the HP printer, anchoring all patch cabling away from compute thermals.',
		glpi: {
			tag: 'HL-NET-01-SWITCH',
			cat: 'Network Backbone / Managed Switch',
			state: 'In Production / Mission Critical',
			depr: 'Enterprise Infrastructure Asset',
			service: '2026-12-18 (Stack Photographed, Diagram Updated)',
			net: '8x Gigabit RJ45 Ports (VLAN 10/20)'
		}
	},
	'nuc': {
		tag: 'HL-NODE-06-NUC-CORE',
		title: 'Headless Intel NUC LAN Backbone',
		os: 'Alpine Linux 3.x (musl)',
		power: '~12.5 W',
		uptime: 'Middle Rack Tier (Always-On)',
		status: 'ONLINE',
		workloads: 'Central LAN AdGuard Home DNS sinkhole, Einstein@Home distributed astrophysics (Fermi LAT gamma-ray pulsar search), Tailscale WireGuard gateway.',
		salvage: 'Compact ultra-low-idle compute node running musl/busybox minimal userspace to maximize CPU cycles dedicated directly to Einstein@Home volunteer astrophysics pulsar search simulations and network-wide DNS filtering.',
		glpi: {
			tag: 'HL-NODE-06-NUC-CORE',
			cat: 'Core Compute / Infrastructure',
			state: 'In Production / Mission Critical',
			depr: 'Active Domestic Asset',
			service: '2026-11-21 (Verified)',
			net: 'Gigabit LAN + Tailscale Mesh'
		}
	},
	's4mini': {
		tag: 'HL-NODE-01-S4MINI',
		title: 'Samsung Galaxy S4 Mini (SCH-I435)',
		os: 'Android 4.4.2 / WebKit ES5',
		power: '~1.8 W',
		uptime: 'Shelf 4 (Bottom Shelf) · USB Host Connected',
		status: 'ONLINE',
		workloads: 'Dedicated 24/7 Duino-Coin web worker node running continuous WebKit multithreaded JavaScript hashing. Local telemetry monitoring web UI hosted on port 8097.',
		salvage: 'Sits directly on the bottom shelf alongside the 2011 Mac, plugged straight into the Mac via physical USB for continuous regulated host power and connection with screen keep-awake.',
		glpi: {
			tag: 'HL-NODE-01-S4MINI',
			cat: 'Mobile Silicon Reclamation',
			state: 'In Production / Dedicated Miner',
			depr: 'Zero Net Book Value ($0 Reclaim)',
			service: '2026-11-21 (USB Host Link Verified)',
			net: 'Wi-Fi 802.11n (Port 8097 Web UI)'
		}
	},
	'mbp2011': {
		tag: 'HL-NODE-03-MBP2011',
		title: 'Mid-2011 Mac (A1278) · Bottom Shelf',
		os: 'Debian 12 Bookworm (Minimal)',
		power: '~18.5 W',
		uptime: 'Bottom Shelf Anchor (99.8%)',
		status: 'ONLINE',
		workloads: 'Batch CPU image generation queue processing, background cryptocurrency mining, automated build worker, and USB host provider for the Samsung S4 Mini.',
		salvage: 'Rescued 2011 Apple unibody anchoring the bottom shelf. Internal battery removed for continuous desk operation and safety (never swollen); repasted with industrial Honeywell PTM7950 phase-change material on copper heatsink.',
		glpi: {
			tag: 'HL-NODE-03-MBP2011',
			cat: 'Server / Compute Node & Host',
			state: 'In Production / Stable',
			depr: 'Salvaged Legacy Hardware',
			service: '2026-11-21 (PTM7950 & USB Host Audit)',
			net: 'Gigabit LAN (VLAN 10)'
		}
	},
	'ypgi1': {
		tag: 'HL-NODE-08-GALPLAYER',
		title: 'Samsung Galaxy Player (YP-GI1)',
		os: 'Android Lightweight WebKit',
		power: '~1.2 W',
		uptime: 'Wall Powered (Charging Strip)',
		status: 'ONLINE',
		workloads: 'Dedicated 24/7 Duino-Coin web worker hashing continuously over local Wi-Fi, contributing micro-scale crypto shares without electrical overhead.',
		salvage: 'Rescued vintage Samsung portable media player repurposed into permanent volunteer silicon. Plugged directly into wall AC power alongside the iPod Touch.',
		glpi: {
			tag: 'HL-NODE-08-GALPLAYER',
			cat: 'Mobile Silicon Reclamation',
			state: 'In Production / Companion Miner',
			depr: 'Zero Net Book Value ($0 Reclaim)',
			service: '2026-11-21 (AC Power Verified)',
			net: 'Wi-Fi 802.11b/g'
		}
	},
	'ipodtouch': {
		tag: 'HL-NODE-09-IPODTOUCH',
		title: 'Apple iPod Touch Miner',
		os: 'iOS WebKit Minimal Engine',
		power: '~1.4 W',
		uptime: 'Wall Powered (Charging Strip)',
		status: 'ONLINE',
		workloads: 'Continuous in-browser Duino-Coin JavaScript hashing engine executing 24/7 over local Wi-Fi.',
		salvage: 'Legacy Apple iPod Touch hardware diverted from electronics waste, mounted on the mobile charging dock running persistent mining loops on wall AC power.',
		glpi: {
			tag: 'HL-NODE-09-IPODTOUCH',
			cat: 'Mobile Silicon Reclamation',
			state: 'In Production / Companion Miner',
			depr: 'Zero Net Book Value ($0 Reclaim)',
			service: '2026-11-21 (AC Power Verified)',
			net: 'Wi-Fi 802.11b/g/n'
		}
	},
	'yoga': {
		tag: 'HL-NODE-02-YOGA-BB',
		title: 'Lenovo Yoga 2 11 Bare-Board Rig',
		os: 'Headless Linux x86_64',
		power: '~6.2 W',
		uptime: 'Shelf 3 (Bottom Shelf) · Open Testbench',
		status: 'ONLINE',
		workloads: 'Continuous crypto mining and lightweight local utility daemon. Completely open-air testbench rig operating 24/7 on the bottom shelf tier, actively cooled from above by the overhead 5V USB blower fan exhausting downward and outward.',
		salvage: 'Rescued from landfill after chassis fracture and puffed lithium battery. Motherboard and daughterboard extracted and bench-mounted in modular plastic cradle with an overhead 5V USB centrifugal cooling blower fan mounted directly above the board.',
		glpi: {
			tag: 'HL-NODE-02-YOGA-BB',
			cat: 'Open-Bench Compute',
			state: 'Active Testbench / Utility',
			depr: '100% Amortized E-Waste',
			service: '2026-11-21 (Thermal Fan Check)',
			net: 'Gigabit Cat6 via Rear USB-A Adapter'
		}
	},
	'hp15': {
		tag: 'HL-NODE-04-HP15',
		title: 'HP Laptop 15 Workhorse (Free HP Laptop, not Fishbeck)',
		os: 'Linux Mint 21 (Cinnamon)',
		power: '~24.0 W',
		uptime: 'Shelf 2 (Middle Shelf) · (98.9%)',
		status: 'ONLINE',
		workloads: 'Continuous local diffusion batch image generation running Realistic Vision 5.1 with LCM LoRA 4-step sampling, background mining, and persistent Rclone Google Drive cloud sync.',
		salvage: 'Repurposed domestic laptop. Configured with headless automated startup daemons and thermal-throttled thread concurrency limits for non-stop generative workflows.',
		glpi: {
			tag: 'HL-NODE-04-HP15',
			cat: 'AI Synthesis / Cloud Gateway',
			state: 'In Production / Media Node',
			depr: 'Repurposed Asset',
			service: '2026-11-21 (Rclone Sync Audit)',
			net: 'Gigabit Cat6 via USB-C Adapter + Wi-Fi 802.11ac'
		}
	},
	'dell': {
		tag: 'HL-NODE-05-DELLTWR',
		title: 'HOMEDELL 2 (Dell Inspiron · "Hopes & Dreams")',
		os: 'Custom Slax Linux (Live USB)',
		power: '~38.0 W',
		uptime: 'Shelf 2 (Middle Shelf) · (97.6%)',
		status: 'ONLINE',
		workloads: 'Batch image generation and crypto mining operating entirely in RAM off a customized Slax USB live drive with persistence overlay. Zero spinning mechanical drive dependency.',
		salvage: 'Dell Inspiron 3668 desktop tower placed horizontally on its own dedicated shelf tier (Shelf 3). Booting 100% into RAM overlay to eliminate disk wear, avoid mechanical drive bottlenecks, and survive sudden power interrupts.',
		glpi: {
			tag: 'HL-NODE-05-DELLTWR',
			cat: 'Diskless RAM Compute',
			state: 'Active Experimental Rig',
			depr: 'Surplus Reclaim',
			service: '2026-11-21 (Slax Kernel Update)',
			net: 'Gigabit Onboard Ethernet'
		}
	},
	'evo870': {
		tag: 'HL-STOR-02-EVO870',
		title: 'Samsung 870 EVO 500GB SSD (VirtualBox VM & Cloning Store)',
		os: 'NTFS / VirtualBox VDI Disk Image Store',
		power: '~2.2 W (USB 3.0 Bus Powered)',
		uptime: 'Shelf 4 (Bottom Shelf) · Waiting on Trio Blocks',
		status: 'ONLINE',
		workloads: 'Samsung SSD waiting patiently on the trio blocks beside FREEHPGAMER (Dec 18, 2026); Y: Steam/Cloud Gaming content returns when it is plugged back in.',
		salvage: 'High-endurance 2.5" solid-state drive mounted directly on top of the ONEFIVE enclosure to offload high-throughput random I/O virtualization loads from primary desktop drives.',
		glpi: {
			tag: 'HL-STOR-02-EVO870',
			cat: 'Storage / Solid State Drive',
			state: 'In Production / Academic Workloads',
			depr: 'Active Production Hardware',
			service: '2026-11-21 (VirtualBox VM Cluster Verified)',
			net: 'USB 3.0 SATA III Bridge (FREEHPGAMER Attached)'
		}
	},
	'onefive': {
		tag: 'HL-STOR-01-ONEFIVE',
		title: 'ONEFIVE Network Storage & Mac VM Target',
		os: '500 GB Toshiba HDD / exFAT / NUC USB',
		power: '~4.5 W',
		uptime: 'Shelf 1 (Top Shelf) · USB 3.0 Bus',
		status: 'ONLINE',
		workloads: 'Direct central storage pool for fleet backups, image generation dataset staging, and mapped Y: drive target for macOS virtual machine workflows.',
		salvage: 'High-speed external enclosure housing repurposed high-capacity SATA media, persistent UUID mount to prevent drive lettering drifts during host reboots.',
		glpi: {
			tag: 'HL-STOR-01-ONEFIVE',
			cat: 'Direct Attached Storage / Backup Pool',
			state: 'In Production / Reliable',
			depr: 'Zero Net Book Value ($0 Reclaim)',
			service: '2026-11-21 (UUID & SMART Verified)',
			net: 'USB 3.0 SuperSpeed / LAN Share'
		}
	},
	'floppy': {
		tag: 'HL-PERIPH-01-FLOPPY',
		title: '3.5" USB Floppy Drive Reader & Optical Media Hub',
		os: 'USB Mass Storage Class (UFI)',
		power: '~1.5 W (Active Seek)',
		uptime: 'Shelf 2 (Upper-Middle Shelf) · On Demand',
		status: 'STANDBY',
		workloads: 'Legacy magnetic diskette recovery, CIS retro media archiving, and CD/DVD physical digitization staging for class curriculum.',
		salvage: 'Vintage 3.5-inch USB floppy drive reader paired with retro optical CD storage spindle on the middle shelf for hands-on legacy media preservation.',
		glpi: {
			tag: 'HL-PERIPH-01-FLOPPY',
			cat: 'Legacy Media Forensics & Digitization',
			state: 'In Service / Functional',
			depr: 'Historical Peripheral Asset',
			service: '2026-11-21 (Head Cleaning & Alignment)',
			net: 'Direct USB Host Bus'
		}
	},
	'usbfan': {
		tag: 'HL-COOL-01-USBFAN',
		title: '5V USB Blower Fan (Overhead Yoga Cooling)',
		os: 'DC 5V Physical Bus (Mac 2011 Powered)',
		power: '~1.8 W',
		uptime: 'Shelf 4 (Bottom Shelf) · 24/7 Continuous',
		status: 'ONLINE',
		workloads: 'Direct forced-air cooling over the bare-board Lenovo Yoga 2 11 motherboard and daughterboard heatsinks via overhead mounting, directing airflow downward onto the PCB and outward across the copper heatsink to eliminate thermal throttling during 24/7 crypto mining.',
		salvage: 'External 5V high-CFM centrifugal blower fan mounted overhead directly above the stripped Lenovo Yoga motherboard, exhausting downward and outward across the exposed heatsink, powered entirely through the Debian 2011 Mac\'s rear USB port.',
		glpi: {
			tag: 'HL-COOL-01-USBFAN',
			cat: 'Active Thermal Auxiliary System',
			state: 'In Production / Continuous Run',
			depr: 'Salvage Cooling Equipment',
			service: '2026-11-23 (Overhead Downward/Outward Airflow Realignment)',
			net: 'Hardwired 5V USB Power Circuit'
		}
	},
	'bluefruit': {
		tag: 'HL-MCU-01-BLUEFRUIT',
		title: 'Adafruit Circuit Playground Bluefruit',
		os: 'CircuitPython / Bare-Metal nRF52840',
		power: '~0.4 W',
		uptime: 'Top Shelf · NUC USB Host (Moved Dec 18, 2026)',
		status: 'ONLINE',
		workloads: 'Room telemetry hosted by the NUC since Dec 18, 2026 (Linux board_host service): temperature, light, sound, plus alligator-clip presence pins A1 stylus, A2 Dan PC chassis, A5 keychain USB-C to Lightning adapter, A6 Windows PC headphone jack.',
		salvage: 'Educational microcontroller board clipped to half the desk; moved from the Windows PC to the NUC on Dec 18, 2026, with stale-snapshot rejection so the old Windows publisher cannot clobber fresh data.',
		glpi: {
			tag: 'HL-MCU-01-BLUEFRUIT',
			cat: 'Microcontroller / Environmental Sensor',
			state: 'Active Testbench / IoT',
			depr: 'Educational Hardware Asset',
			service: '2026-12-18 (NUC Host Migration + Pin Calibration)',
			net: 'USB Serial CDC + Bluetooth LE'
		}
	},
	'optiplex': {
		tag: 'HL-NODE-09-OPTIPLEX',
		title: 'Dell OptiPlex 9020 — the $70 Dan PC (Shelf 1 Top)',
		os: 'Slax USB live system (Christmas SSD install pending)',
		power: '~35 W (Dynamic)',
		uptime: 'Shelf 1 (Top Shelf) · Joined Dec 18, 2026',
		status: 'ONLINE',
		workloads: 'Newest fleet node: i7-4770 (4C/8T), 12 GB RAM, GTX 1050 2 GB, no internal drive yet. Booted from the custom Slax USB on the old ThinkPad Ethernet drop, joined Tailscale, stress-tested Dec 18 (69C package peak, 3.69 GHz all-core, no throttling). Headless over SSH until the Christmas SSD makes it permanent.',
		salvage: 'Facebook Marketplace rescue: listed $95 in Grandville, negotiated to $70 as-is with no drive or OS. Seller Dan sent a BIOS photo and held it pending; no BIOS password, exactly as listed. Dan the man.',
		glpi: {
			tag: 'HL-NODE-09-OPTIPLEX',
			cat: 'Salvage Compute Node',
			state: 'In Service / Awaiting SSD',
			depr: 'Marketplace Reclaim ($70)',
			service: '2026-12-18 (First Boot + Stress Test)',
			net: 'Gigabit LAN + Tailscale Mesh'
		}
	},
	'onetb': {
		tag: 'HL-STOR-03-ONETB',
		title: 'ONETB 1 TB Mirror Drive (NUC-Attached)',
		os: 'WD Blue 1 TB HDD / exFAT / USB SATA',
		power: '~4.5 W',
		uptime: 'Shelf 1 (Top Shelf) · NUC USB',
		status: 'ONLINE',
		workloads: 'ONEFIVE twin: additive sync Dec 18, 2026 copied 13,932 files (62 GB) with zero deletes and verified clean. Holds both movie trees plus ONETB-only surplus awaiting canonical decisions; Jellyfin movie service planned tailnet-only.',
		salvage: 'Drafted into service Dec 18, 2026 ahead of the Sabrent adapter arrival. Not blank and not a simple older copy — two diverged branches, so deletes stay off until Andrew rules on the surplus.',
		glpi: {
			tag: 'HL-STOR-03-ONETB',
			cat: 'Direct Attached Storage / Mirror Pool',
			state: 'In Production / Sync Verified',
			depr: 'Reclaimed Storage',
			service: '2026-12-18 (Inventory + Additive Sync)',
			net: 'USB SATA / NUC Share'
		}
	},
	'winws': {
		tag: 'HL-NODE-07-WINWS',
		title: 'FREEHPGAMER from Fishbeck (Windows 11 Workstation)',
		os: 'Windows 11 Pro (x86_64)',
		power: '~45.0 W (Dynamic)',
		uptime: 'Shelf 4 (Bottom Shelf) · Moved Dec 18, 2026',
		status: 'ONLINE',
		workloads: 'Folding@home molecular dynamics simulations, burst crypto mining, physical optical media archiving / DVD ripping, and local CIS virtualization hypervisor (Hyper-V).',
		salvage: 'Hybrid academic workstation: dynamically schedules distributed medical research and mining workloads during idle hours while providing immediate hardware access for CIS coursework.',
		glpi: {
			tag: 'HL-NODE-07-WINWS',
			cat: 'Hybrid Workstation / Hypervisor',
			state: 'Primary Academic & Compute Node',
			depr: 'Active Educational Hardware',
			service: '2026-12-18 (Moved to Bottom Shelf, Folding Verified)',
			net: 'Gigabit LAN / Wi-Fi 6'
		}
	}
};

function initNodeFleetData() {
	selectNode('optiplex');
}

function selectNode(nodeId) {
	const data = FLEET_DATA[nodeId];
	if (!data) return;

	document.getElementById('insp-tag').textContent = data.tag;
	document.getElementById('insp-title').textContent = data.title;
	document.getElementById('insp-os').textContent = data.os;
	document.getElementById('insp-power').textContent = data.power;
	document.getElementById('insp-uptime').textContent = data.uptime;
	document.getElementById('insp-workloads').textContent = data.workloads;
	document.getElementById('insp-salvage').textContent = data.salvage;

	document.getElementById('glpi-tag').textContent = data.glpi.tag;
	document.getElementById('glpi-cat').textContent = data.glpi.cat;
	document.getElementById('glpi-state').textContent = data.glpi.state;
	document.getElementById('glpi-depr').textContent = data.glpi.depr;
	document.getElementById('glpi-service').textContent = data.glpi.service;
	document.getElementById('glpi-net').textContent = data.glpi.net;

	document.querySelectorAll('.svg-node-group').forEach(el => {
		if (el.getAttribute('data-node') === nodeId) {
			el.classList.add('active-node');
		} else {
			el.classList.remove('active-node');
		}
	});
}

function initViewportInteractivity() {
	document.querySelectorAll('.svg-node-group').forEach(group => {
		group.addEventListener('click', () => {
			const nodeId = group.getAttribute('data-node');
			selectNode(nodeId);
		});
	});

	const viewBtns = document.querySelectorAll('.view-btn');
	const viewIndicator = document.getElementById('current-view-name');
	const netLines = document.getElementById('network-lines');

	viewBtns.forEach(btn => {
		btn.addEventListener('click', () => {
			viewBtns.forEach(b => b.classList.remove('active'));
			btn.classList.add('active');
			const view = btn.getAttribute('data-view');

			if (view === 'topology') {
				viewIndicator.textContent = 'VIEW: Physical Shelves & Workbench Layout';
				netLines.style.opacity = '0.6';
				resetNodeColors();
			} else if (view === 'network') {
				viewIndicator.textContent = 'VIEW: Network Mesh & Active Ports';
				netLines.style.opacity = '1';
				highlightNetworkPorts();
			} else if (view === 'thermals') {
				viewIndicator.textContent = 'VIEW: Thermal Dissipation & Power Profiling';
				netLines.style.opacity = '0.1';
				applyThermalOverlay();
			} else if (view === 'glpi') {
				viewIndicator.textContent = 'VIEW: GLPI Inventory & Asset Lifecycle';
				netLines.style.opacity = '0.4';
				applyGlpiOverlay();
			}
		});
	});

	document.getElementById('reset-viewport-btn').addEventListener('click', () => {
		selectNode('winws');
		document.querySelector('.view-btn[data-view="topology"]').click();
	});
}

function resetNodeColors() {
	document.querySelectorAll('.svg-node-group .node-box').forEach(box => {
		box.style.fill = '';
	});
}

function highlightNetworkPorts() {
	document.querySelectorAll('.svg-node-group .node-box').forEach(box => {
		box.style.fill = '#0f172a';
	});
}

function applyThermalOverlay() {
	const colors = {
		's4mini': '#166534',
		'ypgi1': '#166534',
		'ipodtouch': '#166534',
		'yoga': '#15803d',
		'usbfan': '#0284c7',
		'mbp2011': '#b45309',
		'hp15': '#c2410c',
		'dell': '#b91c1c',
		'floppy': '#475569',
		'onefive': '#0369a1',
		'winws': '#dc2626',
		'nuc': '#15803d',
		'bluefruit': '#10b981'
	};
	document.querySelectorAll('.svg-node-group').forEach(group => {
		const node = group.getAttribute('data-node');
		const box = group.querySelector('.node-box');
		if (colors[node]) {
			box.style.fill = colors[node];
		}
	});
}

function applyGlpiOverlay() {
	document.querySelectorAll('.svg-node-group .node-box').forEach(box => {
		box.style.fill = '#1e3a5f';
	});
}

function initNodeFilter() {
	if (!document.querySelector('.node-filter-btn')) return;
	const filterBtns = document.querySelectorAll('.node-filter-btn');
	const cards = document.querySelectorAll('.fleet-card');

	filterBtns.forEach(btn => {
		btn.addEventListener('click', () => {
			filterBtns.forEach(b => b.classList.remove('active'));
			btn.classList.add('active');
			const filter = btn.getAttribute('data-filter');

			cards.forEach(card => {
				const cats = card.getAttribute('data-category');
				if (filter === 'all' || cats.includes(filter)) {
					card.style.display = 'flex';
				} else {
					card.style.display = 'none';
				}
			});
		});
	});

	cards.forEach(card => {
		card.addEventListener('click', () => {
			const id = card.getAttribute('data-id');
			selectNode(id);
			document.getElementById('fleet-viewport-container').scrollIntoView({ behavior: 'smooth', block: 'center' });
		});
	});
}

// -------------------------------------------------------------
// Hardware Longevity & Salvage ROI Calculator (Option D - 9 Nodes)
// -------------------------------------------------------------
function initRoiCalculator() {
	if (!document.getElementById('sl-nodes')) return;
	const slNodes = document.getElementById('sl-nodes');
	const slLifespan = document.getElementById('sl-lifespan');
	const slCost = document.getElementById('sl-cost');
	const slCloud = document.getElementById('sl-cloud');
	const slPower = document.getElementById('sl-power');
	const slKwh = document.getElementById('sl-kwh');

	const valNodes = document.getElementById('val-nodes');
	const valLifespan = document.getElementById('val-lifespan');
	const valCost = document.getElementById('val-cost');
	const valCloud = document.getElementById('val-cloud');
	const valPower = document.getElementById('val-power');
	const valKwh = document.getElementById('val-kwh');

	const roiNetSavings = document.getElementById('roi-net-savings');
	const roiCapex = document.getElementById('roi-capex');
	const roiCloud = document.getElementById('roi-cloud');
	const roiElectric = document.getElementById('roi-electric');
	const roiEwaste = document.getElementById('roi-ewaste');
	const roiHours = document.getElementById('roi-hours');
	const roiPercentage = document.getElementById('roi-percentage');

	function calculate() {
		const nodes = parseInt(slNodes.value, 10);
		const years = parseFloat(slLifespan.value);
		const costPerNode = parseFloat(slCost.value);
		const cloudPerMonth = parseFloat(slCloud.value);
		const wattsPerNode = parseFloat(slPower.value);
		const tariffKwh = parseFloat(slKwh.value);

		valNodes.textContent = `${nodes} nodes`;
		valLifespan.textContent = `${years.toFixed(1)} years`;
		valCost.textContent = `$${Math.round(costPerNode)}`;
		valCloud.textContent = `$${Math.round(cloudPerMonth)} / mo`;
		valPower.textContent = `${Math.round(wattsPerNode)} W / node`;
		valKwh.textContent = `$${tariffKwh.toFixed(2)} / kWh`;

		const capexAvoided = nodes * costPerNode;
		const totalMonths = years * 12;
		const cloudAvoided = nodes * cloudPerMonth * totalMonths;
		const grossSavings = capexAvoided + cloudAvoided;

		const totalHoursPerNode = years * 8766;
		const totalKwh = (nodes * wattsPerNode * totalHoursPerNode) / 1000;
		const electricityCost = totalKwh * tariffKwh;

		const netSavings = grossSavings - electricityCost;
		const ewasteKg = nodes * 2.7; // average device weight across laptops, towers and mobile
		const computeHours = nodes * totalHoursPerNode;
		const roiPct = electricityCost > 0 ? ((netSavings / (electricityCost + (nodes * 20))) * 100) : 999;

		roiNetSavings.textContent = `$${Math.round(netSavings).toLocaleString()}`;
		roiCapex.textContent = `$${Math.round(capexAvoided).toLocaleString()}`;
		roiCloud.textContent = `$${Math.round(cloudAvoided).toLocaleString()}`;
		roiElectric.textContent = `-$${Math.round(electricityCost).toLocaleString()}`;
		roiEwaste.textContent = `${ewasteKg.toFixed(1)} kg`;
		roiHours.textContent = `${Math.round(computeHours).toLocaleString()} hrs`;
		roiPercentage.textContent = `${Math.round(roiPct)}%`;

		const kpiTotalSaved = document.getElementById('kpi-total-saved');
		const kpiComputeHours = document.getElementById('kpi-compute-hours');
		const kpiLifespanExt = document.getElementById('kpi-lifespan-ext');
		const kpiNodeCount = document.getElementById('kpi-node-count');

		if (kpiTotalSaved) kpiTotalSaved.textContent = `$${Math.round(grossSavings).toLocaleString()}`;
		if (kpiComputeHours) kpiComputeHours.textContent = `${Math.round(computeHours).toLocaleString()}`;
		if (kpiLifespanExt) kpiLifespanExt.textContent = `+${years.toFixed(1)} yrs`;
		if (kpiNodeCount) kpiNodeCount.textContent = nodes;
	}

	[slNodes, slLifespan, slCost, slCloud, slPower, slKwh].forEach(input => {
		input.addEventListener('input', calculate);
	});

	const presetBtns = document.querySelectorAll('.preset-btn');
	presetBtns.forEach(btn => {
		btn.addEventListener('click', () => {
			presetBtns.forEach(b => b.classList.remove('active'));
			btn.classList.add('active');
			const preset = btn.getAttribute('data-preset');

			if (preset === 'current') {
				slNodes.value = 9;
				slLifespan.value = 3.5;
				slCost.value = 380;
				slCloud.value = 22;
				slPower.value = 17;
				slKwh.value = 0.16;
			} else if (preset === 'lowpower') {
				slNodes.value = 6;
				slLifespan.value = 4.0;
				slCost.value = 250;
				slCloud.value = 15;
				slPower.value = 6;
				slKwh.value = 0.14;
			} else if (preset === 'cloud') {
				slNodes.value = 12;
				slLifespan.value = 5.0;
				slCost.value = 550;
				slCloud.value = 35;
				slPower.value = 28;
				slKwh.value = 0.18;
			}
			calculate();
		});
	});

	calculate();
}

window.selectNode = selectNode;
