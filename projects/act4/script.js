function openCartModal() {
  const modal = document.getElementById("button");
  if (modal) {
    modal.style.display = "block";
  }
}

function closeCartModal() {
  const modal = document.getElementById("button");
  if (modal) {
    modal.style.display = "none";
  }
}

// Close modal when clicking on the dark background outside the card
window.onclick = function (event) {
  const modal = document.getElementById("button");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

// Filter function for catalog
function filterProducts() {
  const catValue = document.getElementById("categoryFilter").value;
  const budGetValue = document.getElementById("budgetFilter").value;
  const rows = document.querySelectorAll("#catalogTable tbody tr");

  rows.forEach((row) => {
    const rowCat = row.getAttribute("data-category");
    const rowBud = row.getAttribute("data-budget");

    const matchesCat = catValue === "ALL" || rowCat === catValue;
    const matchesBud = budGetValue === "ALL" || rowBud === budGetValue;

    if (matchesCat && matchesBud) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
}
/* ==========================================================================
   Tech On-Call Product Catalog Logic
   Complete 200+ Product Inventory Across 13 Hardware & Service Categories
   ========================================================================== */

const productsData = [
  // -------------------------------------------------------------------------
  // 1. STORAGE (SSDs & HDDs)
  // -------------------------------------------------------------------------
  {
    id: 101,
    name: "Kingston NV2 PCIe 4.0 M.2 NVMe SSD 500GB",
    brand: "Kingston",
    options: "500GB | Up to 3500MB/s",
    priceMin: 1850,
    priceMax: 2200,
    priceDisplay: "₱1,850 - ₱2,200",
    category: "Storage",
    tag: "NVMe Gen4",
  },
  {
    id: 102,
    name: "Kingston NV2 PCIe 4.0 M.2 NVMe SSD 1TB",
    brand: "Kingston",
    options: "1TB | Up to 3500MB/s",
    priceMin: 3250,
    priceMax: 3750,
    priceDisplay: "₱3,250 - ₱3,750",
    category: "Storage",
    tag: "NVMe Gen4",
  },
  {
    id: 103,
    name: "Kingston NV2 PCIe 4.0 M.2 NVMe SSD 2TB",
    brand: "Kingston",
    options: "2TB | Up to 3500MB/s",
    priceMin: 5950,
    priceMax: 6800,
    priceDisplay: "₱5,950 - ₱6,800",
    category: "Storage",
    tag: "NVMe Gen4",
  },
  {
    id: 104,
    name: "ADATA XPG SX8200 Pro M.2 NVMe 512GB",
    brand: "ADATA",
    options: "512GB | 3500MB/s Read | DRAM Cache",
    priceMin: 2100,
    priceMax: 2450,
    priceDisplay: "₱2,100 - ₱2,450",
    category: "Storage",
    tag: "DRAM Cache",
  },
  {
    id: 105,
    name: "ADATA XPG SX8200 Pro M.2 NVMe 1TB",
    brand: "ADATA",
    options: "1TB | 3500MB/s Read | DRAM Cache",
    priceMin: 3600,
    priceMax: 4100,
    priceDisplay: "₱3,600 - ₱4,100",
    category: "Storage",
    tag: "DRAM Cache",
  },
  {
    id: 106,
    name: "Samsung 970 EVO Plus M.2 NVMe 500GB",
    brand: "Samsung",
    options: "500GB | V-NAND | DRAM Cache",
    priceMin: 2850,
    priceMax: 3300,
    priceDisplay: "₱2,850 - ₱3,300",
    category: "Storage",
    tag: "Samsung V-NAND",
  },
  {
    id: 107,
    name: "Samsung 970 EVO Plus M.2 NVMe 1TB",
    brand: "Samsung",
    options: "1TB | 3500MB/s Read",
    priceMin: 4600,
    priceMax: 5200,
    priceDisplay: "₱4,600 - ₱5,200",
    category: "Storage",
    tag: "High Endurance",
  },
  {
    id: 108,
    name: "Samsung 980 PRO PCIe 4.0 M.2 NVMe 1TB",
    brand: "Samsung",
    options: "1TB | 7000MB/s Read",
    priceMin: 5800,
    priceMax: 6500,
    priceDisplay: "₱5,800 - ₱6,500",
    category: "Storage",
    tag: "Gen4 Flagship",
  },
  {
    id: 109,
    name: "Samsung 990 PRO PCIe 4.0 M.2 NVMe 2TB",
    brand: "Samsung",
    options: "2TB | 7450MB/s Read",
    priceMin: 10500,
    priceMax: 11800,
    priceDisplay: "₱10,500 - ₱11,800",
    category: "Storage",
    tag: "Gen4 Extreme",
  },
  {
    id: 110,
    name: "Crucial P3 PCIe 3.0 M.2 NVMe 500GB",
    brand: "Crucial",
    options: "500GB | 3500MB/s",
    priceMin: 1950,
    priceMax: 2300,
    priceDisplay: "₱1,950 - ₱2,300",
    category: "Storage",
    tag: "NVMe Gen3",
  },
  {
    id: 111,
    name: "Crucial P3 PCIe 3.0 M.2 NVMe 1TB",
    brand: "Crucial",
    options: "1TB | 3500MB/s",
    priceMin: 3350,
    priceMax: 3850,
    priceDisplay: "₱3,350 - ₱3,850",
    category: "Storage",
    tag: "NVMe Gen3",
  },
  {
    id: 112,
    name: "Crucial P3 Plus PCIe 4.0 M.2 NVMe 1TB",
    brand: "Crucial",
    options: "1TB | 5000MB/s",
    priceMin: 3850,
    priceMax: 4400,
    priceDisplay: "₱3,850 - ₱4,400",
    category: "Storage",
    tag: "Gen4 Value",
  },
  {
    id: 113,
    name: 'Crucial BX500 2.5" SATA III SSD 240GB',
    brand: "Crucial",
    options: "240GB | 540MB/s Read",
    priceMin: 1050,
    priceMax: 1300,
    priceDisplay: "₱1,050 - ₱1,300",
    category: "Storage",
    tag: "SATA III",
  },
  {
    id: 114,
    name: 'Crucial BX500 2.5" SATA III SSD 480GB',
    brand: "Crucial",
    options: "480GB | 540MB/s Read",
    priceMin: 1750,
    priceMax: 2100,
    priceDisplay: "₱1,750 - ₱2,100",
    category: "Storage",
    tag: "SATA III",
  },
  {
    id: 115,
    name: 'Crucial BX500 2.5" SATA III SSD 1TB',
    brand: "Crucial",
    options: "1TB | 540MB/s Read",
    priceMin: 3100,
    priceMax: 3600,
    priceDisplay: "₱3,100 - ₱3,600",
    category: "Storage",
    tag: "SATA III",
  },
  {
    id: 116,
    name: 'Kingston A400 2.5" SATA III SSD 240GB',
    brand: "Kingston",
    options: "240GB | 500MB/s Read",
    priceMin: 1100,
    priceMax: 1350,
    priceDisplay: "₱1,100 - ₱1,350",
    category: "Storage",
    tag: "SATA III",
  },
  {
    id: 117,
    name: 'Kingston A400 2.5" SATA III SSD 480GB',
    brand: "Kingston",
    options: "480GB | 500MB/s Read",
    priceMin: 1800,
    priceMax: 2150,
    priceDisplay: "₱1,800 - ₱2,150",
    category: "Storage",
    tag: "SATA III",
  },
  {
    id: 118,
    name: 'Kingston A400 2.5" SATA III SSD 960GB',
    brand: "Kingston",
    options: "960GB | 500MB/s Read",
    priceMin: 3200,
    priceMax: 3700,
    priceDisplay: "₱3,200 - ₱3,700",
    category: "Storage",
    tag: "SATA III",
  },
  {
    id: 119,
    name: 'Seagate Barracuda 3.5" Desktop HDD 1TB',
    brand: "Seagate",
    options: "1TB | 7200 RPM | 64MB Cache",
    priceMin: 2250,
    priceMax: 2600,
    priceDisplay: "₱2,250 - ₱2,600",
    category: "Storage",
    tag: "HDD 7200RPM",
  },
  {
    id: 120,
    name: 'Seagate Barracuda 3.5" Desktop HDD 2TB',
    brand: "Seagate",
    options: "2TB | 256MB Cache | 7200 RPM",
    priceMin: 3200,
    priceMax: 3700,
    priceDisplay: "₱3,200 - ₱3,700",
    category: "Storage",
    tag: "HDD 2TB",
  },
  {
    id: 121,
    name: 'Western Digital WD Blue 3.5" HDD 1TB',
    brand: "Western Digital",
    options: "1TB | 7200 RPM",
    priceMin: 2300,
    priceMax: 2650,
    priceDisplay: "₱2,300 - ₱2,650",
    category: "Storage",
    tag: "HDD Desktop",
  },
  {
    id: 122,
    name: "Western Digital WD Purple Surveillance HDD 2TB",
    brand: "WD Purple",
    options: "2TB | AllFrame Tech | 24/7 CCTV",
    priceMin: 3450,
    priceMax: 3900,
    priceDisplay: "₱3,450 - ₱3,900",
    category: "Storage",
    tag: "CCTV Storage",
  },
  {
    id: 123,
    name: 'Transcend / ADATA 2.5" External HDD 1TB',
    brand: "Transcend",
    options: "1TB USB 3.1 Shockproof Rubber Shell",
    priceMin: 2800,
    priceMax: 3300,
    priceDisplay: "₱2,800 - ₱3,300",
    category: "Storage",
    tag: "External HDD",
  },

  // -------------------------------------------------------------------------
  // 2. RAM / MEMORY MODULES
  // -------------------------------------------------------------------------
  {
    id: 201,
    name: "Kingston Fury Beast 8GB DDR4 3200MHz Desktop RAM",
    brand: "Kingston",
    options: "8GB DDR4 | 3200MHz CL16 Heatspreader",
    priceMin: 1250,
    priceMax: 1500,
    priceDisplay: "₱1,250 - ₱1,500",
    category: "RAM",
    tag: "DDR4 Desktop",
  },
  {
    id: 202,
    name: "Kingston Fury Beast 16GB DDR4 3200MHz Desktop RAM",
    brand: "Kingston",
    options: "16GB DDR4 | 3200MHz CL16",
    priceMin: 2250,
    priceMax: 2600,
    priceDisplay: "₱2,250 - ₱2,600",
    category: "RAM",
    tag: "DDR4 Desktop",
  },
  {
    id: 203,
    name: "Kingston Fury Beast RGB 16GB (2x8GB) DDR4 3200MHz",
    brand: "Kingston",
    options: "16GB Kit (2x8GB) | RGB Sync",
    priceMin: 2800,
    priceMax: 3200,
    priceDisplay: "₱2,800 - ₱3,200",
    category: "RAM",
    tag: "DDR4 Dual Kit",
  },
  {
    id: 204,
    name: "TeamGroup T-Force Vulcan Z 8GB DDR4 3200MHz",
    brand: "TeamGroup",
    options: "8GB DDR4 | Red/Gray Aluminum Heatsink",
    priceMin: 1150,
    priceMax: 1400,
    priceDisplay: "₱1,150 - ₱1,400",
    category: "RAM",
    tag: "DDR4 Value",
  },
  {
    id: 205,
    name: "TeamGroup T-Force Vulcan Z 16GB DDR4 3200MHz",
    brand: "TeamGroup",
    options: "16GB DDR4 | 3200MHz",
    priceMin: 2150,
    priceMax: 2500,
    priceDisplay: "₱2,150 - ₱2,500",
    category: "RAM",
    tag: "DDR4 Value",
  },
  {
    id: 206,
    name: "TeamGroup T-Force Delta RGB 16GB (2x8GB) DDR4 3600MHz",
    brand: "TeamGroup",
    options: "16GB Kit (2x8GB) | White / Black",
    priceMin: 3100,
    priceMax: 3500,
    priceDisplay: "₱3,100 - ₱3,500",
    category: "RAM",
    tag: "DDR4 3600MHz",
  },
  {
    id: 207,
    name: "Crucial 8GB DDR4 3200MHz SODIMM Laptop RAM",
    brand: "Crucial",
    options: "8GB DDR4 | 3200MHz SODIMM 1.2V",
    priceMin: 1100,
    priceMax: 1350,
    priceDisplay: "₱1,100 - ₱1,350",
    category: "RAM",
    tag: "Laptop DDR4",
  },
  {
    id: 208,
    name: "Crucial 16GB DDR4 3200MHz SODIMM Laptop RAM",
    brand: "Crucial",
    options: "16GB DDR4 | 3200MHz SODIMM",
    priceMin: 2100,
    priceMax: 2450,
    priceDisplay: "₱2,100 - ₱2,450",
    category: "RAM",
    tag: "Laptop DDR4",
  },
  {
    id: 209,
    name: "Kingston 8GB DDR5 4800MHz SODIMM Laptop RAM",
    brand: "Kingston",
    options: "8GB DDR5 | 4800MHz Non-ECC",
    priceMin: 1650,
    priceMax: 1950,
    priceDisplay: "₱1,650 - ₱1,950",
    category: "RAM",
    tag: "Laptop DDR5",
  },
  {
    id: 210,
    name: "Kingston 16GB DDR5 5600MHz SODIMM Laptop RAM",
    brand: "Kingston",
    options: "16GB DDR5 | 5600MHz High Speed",
    priceMin: 3100,
    priceMax: 3600,
    priceDisplay: "₱3,100 - ₱3,600",
    category: "RAM",
    tag: "Laptop DDR5",
  },
  {
    id: 211,
    name: "Kingston Fury Beast 16GB DDR5 5600MHz Desktop RAM",
    brand: "Kingston",
    options: "16GB Single | DDR5 5600MHz CL36",
    priceMin: 3100,
    priceMax: 3550,
    priceDisplay: "₱3,100 - ₱3,550",
    category: "RAM",
    tag: "DDR5 Desktop",
  },
  {
    id: 212,
    name: "Kingston Fury Beast 32GB (2x16GB) DDR5 6000MHz",
    brand: "Kingston",
    options: "32GB Dual Kit | Expo / XMP Ready",
    priceMin: 6800,
    priceMax: 7600,
    priceDisplay: "₱6,800 - ₱7,600",
    category: "RAM",
    tag: "DDR5 6000MHz",
  },
  {
    id: 213,
    name: "Corsair Vengeance RGB 32GB (2x16GB) DDR5 6000MHz",
    brand: "Corsair",
    options: "32GB Kit | Black / White Aluminum",
    priceMin: 7800,
    priceMax: 8600,
    priceDisplay: "₱7,800 - ₱8,600",
    category: "RAM",
    tag: "DDR5 High-End",
  },

  // -------------------------------------------------------------------------
  // 3. MOTHERBOARDS & INTERNAL PARTS
  // -------------------------------------------------------------------------
  {
    id: 301,
    name: "MSI A520M-A PRO AMD AM4 Motherboard",
    brand: "MSI",
    options: "Micro-ATX | AM4 | DDR4 | M.2 Slot",
    priceMin: 3200,
    priceMax: 3600,
    priceDisplay: "₱3,200 - ₱3,600",
    category: "Motherboards",
    tag: "AM4 Budget",
  },
  {
    id: 302,
    name: "MSI B550M PRO-VDH WiFi AM4 Motherboard",
    brand: "MSI",
    options: "Micro-ATX | AM4 | Wi-Fi 5 | Dual M.2",
    priceMin: 5800,
    priceMax: 6400,
    priceDisplay: "₱5,800 - ₱6,400",
    category: "Motherboards",
    tag: "AM4 Best Seller",
  },
  {
    id: 303,
    name: "ASUS TUF Gaming B550M-Plus WiFi II",
    brand: "ASUS",
    options: "Micro-ATX | AM4 | Wi-Fi 6 | Heavy VRM",
    priceMin: 7600,
    priceMax: 8300,
    priceDisplay: "₱7,600 - ₱8,300",
    category: "Motherboards",
    tag: "AM4 Tough",
  },
  {
    id: 304,
    name: "Gigabyte B650M Gaming WiFi AM5 Motherboard",
    brand: "Gigabyte",
    options: "Micro-ATX | AM5 | DDR5 | Wi-Fi 6E",
    priceMin: 7200,
    priceMax: 7900,
    priceDisplay: "₱7,200 - ₱7,900",
    category: "Motherboards",
    tag: "AM5 DDR5",
  },
  {
    id: 305,
    name: "MSI MAG B650M MORTAR WIFI AM5",
    brand: "MSI",
    options: "Micro-ATX | AM5 | DDR5 | 12+2+1 VRM",
    priceMin: 11200,
    priceMax: 12500,
    priceDisplay: "₱11,200 - ₱12,500",
    category: "Motherboards",
    tag: "AM5 Premium",
  },
  {
    id: 306,
    name: "Gigabyte H610M S2H DDR4 LGA1700 Motherboard",
    brand: "Gigabyte",
    options: "Micro-ATX | LGA1700 | DDR4 | HDMI/DP",
    priceMin: 4200,
    priceMax: 4700,
    priceDisplay: "₱4,200 - ₱4,700",
    category: "Motherboards",
    tag: "LGA1700 Entry",
  },
  {
    id: 307,
    name: "ASUS Prime B760M-A WiFi D4 LGA1700",
    brand: "ASUS",
    options: "Micro-ATX | LGA1700 | DDR4 | Wi-Fi 6",
    priceMin: 7400,
    priceMax: 8100,
    priceDisplay: "₱7,400 - ₱8,100",
    category: "Motherboards",
    tag: "LGA1700 Wi-Fi",
  },
  {
    id: 308,
    name: "Arctic MX-4 High-Performance Thermal Compound (4g)",
    brand: "Arctic",
    options: "4g Syringe | Non-Conductive Paste",
    priceMin: 350,
    priceMax: 480,
    priceDisplay: "₱350 - ₱480",
    category: "Motherboards",
    tag: "Thermal Paste",
  },
  {
    id: 309,
    name: "Thermal Grizzly Kryonaut Thermal Grease (1g)",
    brand: "Thermal Grizzly",
    options: "1g High Thermal Conductivity 12.5 W/mK",
    priceMin: 450,
    priceMax: 600,
    priceDisplay: "₱450 - ₱600",
    category: "Motherboards",
    tag: "Overclocking Paste",
  },

  // -------------------------------------------------------------------------
  // 4. CPUS & PROCESSORS
  // -------------------------------------------------------------------------
  {
    id: 401,
    name: "AMD Ryzen 3 3200G with Radeon Vega 8 Graphics",
    brand: "AMD",
    options: "4-Cores / 4-Threads | Socket AM4 | iGPU",
    priceMin: 4200,
    priceMax: 4700,
    priceDisplay: "₱4,200 - ₱4,700",
    category: "CPUs",
    tag: "AM4 with iGPU",
  },
  {
    id: 402,
    name: "AMD Ryzen 5 4600G with Radeon Graphics",
    brand: "AMD",
    options: "6-Cores / 12-Threads | Socket AM4 | iGPU",
    priceMin: 5400,
    priceMax: 5900,
    priceDisplay: "₱5,400 - ₱5,900",
    category: "CPUs",
    tag: "AM4 APU Value",
  },
  {
    id: 403,
    name: "AMD Ryzen 5 5600G with Radeon Graphics",
    brand: "AMD",
    options: "6-Cores / 12-Threads | Socket AM4 | iGPU",
    priceMin: 6800,
    priceMax: 7400,
    priceDisplay: "₱6,800 - ₱7,400",
    category: "CPUs",
    tag: "AM4 Best APU",
  },
  {
    id: 404,
    name: "AMD Ryzen 5 5600 Processor",
    brand: "AMD",
    options: "6-Cores / 12-Threads | Socket AM4 | PCIe 4.0",
    priceMin: 6200,
    priceMax: 6800,
    priceDisplay: "₱6,200 - ₱6,800",
    category: "CPUs",
    tag: "AM4 Gaming",
  },
  {
    id: 405,
    name: "AMD Ryzen 7 5700X Processor",
    brand: "AMD",
    options: "8-Cores / 16-Threads | Socket AM4 | 65W TDP",
    priceMin: 9200,
    priceMax: 10200,
    priceDisplay: "₱9,200 - ₱10,200",
    category: "CPUs",
    tag: "8-Core AM4",
  },
  {
    id: 406,
    name: "AMD Ryzen 5 7500F Processor",
    brand: "AMD",
    options: "6-Cores / 12-Threads | Socket AM5 | DDR5 Only",
    priceMin: 9500,
    priceMax: 10400,
    priceDisplay: "₱9,500 - ₱10,400",
    category: "CPUs",
    tag: "AM5 Budget",
  },
  {
    id: 407,
    name: "AMD Ryzen 5 7600 Processor",
    brand: "AMD",
    options: "6-Cores / 12-Threads | Socket AM5 | iGPU",
    priceMin: 11500,
    priceMax: 12600,
    priceDisplay: "₱11,500 - ₱12,600",
    category: "CPUs",
    tag: "AM5 Mainstream",
  },
  {
    id: 408,
    name: "AMD Ryzen 7 7800X3D 3D V-Cache Processor",
    brand: "AMD",
    options: "8-Cores / 16-Threads | Socket AM5 | Flagship Gaming",
    priceMin: 22500,
    priceMax: 24500,
    priceDisplay: "₱22,500 - ₱24,500",
    category: "CPUs",
    tag: "King of Gaming",
  },
  {
    id: 409,
    name: "Intel Core i3-12100F Processor",
    brand: "Intel",
    options: "4-Cores / 8-Threads | LGA1700",
    priceMin: 4800,
    priceMax: 5300,
    priceDisplay: "₱4,800 - ₱5,300",
    category: "CPUs",
    tag: "LGA1700 Budget",
  },
  {
    id: 410,
    name: "Intel Core i5-12400F Processor",
    brand: "Intel",
    options: "6-Cores / 12-Threads | LGA1700",
    priceMin: 7200,
    priceMax: 7900,
    priceDisplay: "₱7,200 - ₱7,900",
    category: "CPUs",
    tag: "LGA1700 Value",
  },
  {
    id: 411,
    name: "Intel Core i5-13400F Processor",
    brand: "Intel",
    options: "10-Cores (6P+4E) / 16-Threads | LGA1700",
    priceMin: 10200,
    priceMax: 11200,
    priceDisplay: "₱10,200 - ₱11,200",
    category: "CPUs",
    tag: "13th Gen i5",
  },
  {
    id: 412,
    name: "Intel Core i5-14600KF Processor",
    brand: "Intel",
    options: "14-Cores (6P+8E) / 20-Threads | LGA1700",
    priceMin: 17500,
    priceMax: 19000,
    priceDisplay: "₱17,500 - ₱19,000",
    category: "CPUs",
    tag: "14th Gen Unlocked",
  },

  // -------------------------------------------------------------------------
  // 5. POWER SUPPLY UNITS (PSUS)
  // -------------------------------------------------------------------------
  {
    id: 501,
    name: "Intex / Keytech 600W Standard Power Supply",
    brand: "Intex",
    options: "600W Basic Office PC PSU",
    priceMin: 650,
    priceMax: 850,
    priceDisplay: "₱650 - ₱850",
    category: "PSUs",
    tag: "Basic PSU",
  },
  {
    id: 502,
    name: "SilverStone Strider Essential 500W 80+ White",
    brand: "SilverStone",
    options: "500W | 80 Plus White | Single +12V Rail",
    priceMin: 1950,
    priceMax: 2200,
    priceDisplay: "₱1,950 - ₱2,200",
    category: "PSUs",
    tag: "80+ White",
  },
  {
    id: 503,
    name: "DeepCool PK550D 550W 80+ Bronze Power Supply",
    brand: "DeepCool",
    options: "550W | 80+ Bronze Certified | Flat Black Cables",
    priceMin: 2400,
    priceMax: 2750,
    priceDisplay: "₱2,400 - ₱2,750",
    category: "PSUs",
    tag: "80+ Bronze",
  },
  {
    id: 504,
    name: "Corsair CV550 550W 80+ Bronze Power Supply",
    brand: "Corsair",
    options: "550W | 80+ Bronze | Continuous Power",
    priceMin: 2700,
    priceMax: 3100,
    priceDisplay: "₱2,700 - ₱3,100",
    category: "PSUs",
    tag: "Corsair Quality",
  },
  {
    id: 505,
    name: "MSI MAG A650BN 650W 80+ Bronze Power Supply",
    brand: "MSI",
    options: "650W | 80+ Bronze | DC-to-DC Design",
    priceMin: 2950,
    priceMax: 3350,
    priceDisplay: "₱2,950 - ₱3,350",
    category: "PSUs",
    tag: "650W Bronze",
  },
  {
    id: 506,
    name: "Corsair CX650M 650W 80+ Bronze Semi-Modular",
    brand: "Corsair",
    options: "650W | Semi-Modular | 80+ Bronze",
    priceMin: 3800,
    priceMax: 4300,
    priceDisplay: "₱3,800 - ₱4,300",
    category: "PSUs",
    tag: "Semi-Modular",
  },
  {
    id: 507,
    name: "Gigabyte P750GM 750W 80+ Gold Fully Modular",
    brand: "Gigabyte",
    options: "750W | 80+ Gold | Fully Modular",
    priceMin: 4800,
    priceMax: 5400,
    priceDisplay: "₱4,800 - ₱5,400",
    category: "PSUs",
    tag: "80+ Gold",
  },
  {
    id: 508,
    name: "Corsair RM750e 750W 80+ Gold ATX 3.0 Fully Modular",
    brand: "Corsair",
    options: "750W | PCIe 5.0 12VHPWR Ready | Quiet Fan",
    priceMin: 6400,
    priceMax: 7100,
    priceDisplay: "₱6,400 - ₱7,100",
    category: "PSUs",
    tag: "ATX 3.0 Ready",
  },
  {
    id: 509,
    name: "Seasonic Focus GX-850 850W 80+ Gold Modular",
    brand: "Seasonic",
    options: "850W | 80+ Gold | 10-Year Warranty",
    priceMin: 7800,
    priceMax: 8600,
    priceDisplay: "₱7,800 - ₱8,600",
    category: "PSUs",
    tag: "Seasonic Gold",
  },

  // -------------------------------------------------------------------------
  // 6. NETWORKING & WI-FI ACCESSORIES
  // -------------------------------------------------------------------------
  {
    id: 601,
    name: "Mercusys MW150US N150 Mini USB Wi-Fi Adapter",
    brand: "Mercusys",
    options: "150Mbps | Compact Nano Design",
    priceMin: 280,
    priceMax: 380,
    priceDisplay: "₱280 - ₱380",
    category: "Networking",
    tag: "Nano USB",
  },
  {
    id: 602,
    name: "TP-Link Archer T2U Plus AC600 USB Wi-Fi Adapter",
    brand: "TP-Link",
    options: "Dual-Band 600Mbps | High Gain Antenna",
    priceMin: 650,
    priceMax: 820,
    priceDisplay: "₱650 - ₱820",
    category: "Networking",
    tag: "High Gain",
  },
  {
    id: 603,
    name: "TP-Link Archer TX20U Plus AX1800 Wi-Fi 6 USB",
    brand: "TP-Link",
    options: "Wi-Fi 6 | 1800Mbps Dual Antenna USB 3.0",
    priceMin: 1450,
    priceMax: 1750,
    priceDisplay: "₱1,450 - ₱1,750",
    category: "Networking",
    tag: "Wi-Fi 6 USB",
  },
  {
    id: 604,
    name: "TP-Link Archer TX55E AX3000 PCIe Wi-Fi 6 Card",
    brand: "TP-Link",
    options: "Wi-Fi 6 + Bluetooth 5.2 | Heat Sink",
    priceMin: 1850,
    priceMax: 2200,
    priceDisplay: "₱1,850 - ₱2,200",
    category: "Networking",
    tag: "PCIe Wi-Fi 6",
  },
  {
    id: 605,
    name: "TP-Link LS1005G 5-Port Gigabit Desktop Switch",
    brand: "TP-Link",
    options: "5x 10/100/1000Mbps RJ45 Ports",
    priceMin: 620,
    priceMax: 780,
    priceDisplay: "₱620 - ₱780",
    category: "Networking",
    tag: "Gigabit Switch",
  },
  {
    id: 606,
    name: "TP-Link LS1008G 8-Port Gigabit Desktop Switch",
    brand: "TP-Link",
    options: "8x 10/100/1000Mbps Steel Case",
    priceMin: 920,
    priceMax: 1150,
    priceDisplay: "₱920 - ₱1,150",
    category: "Networking",
    tag: "Gigabit Switch",
  },
  {
    id: 607,
    name: "Mercusys Halo H30G AC1200 Whole Home Mesh (2-Pack)",
    brand: "Mercusys",
    options: "Dual Band Mesh Wi-Fi | Covers up to 280 sqm",
    priceMin: 2200,
    priceMax: 2600,
    priceDisplay: "₱2,200 - ₱2,600",
    category: "Networking",
    tag: "Mesh System",
  },
  {
    id: 608,
    name: "Cat6 Outdoor/Indoor Shielded LAN Cable (Per Meter)",
    brand: "Generic",
    options: "Pure Copper 1000Mbps Gigabit Cable",
    priceMin: 18,
    priceMax: 25,
    priceDisplay: "₱18 - ₱25 /m",
    category: "Networking",
    tag: "Cat6 Cabling",
  },

  // -------------------------------------------------------------------------
  // 7. ACCESSORIES, POWER PROTECTION & CARE
  // -------------------------------------------------------------------------
  {
    id: 701,
    name: "APC Easy UPS BVX700L-PH 700VA / 360W AVR",
    brand: "APC",
    options: "Line Interactive | 4x Universal Sockets",
    priceMin: 3200,
    priceMax: 3650,
    priceDisplay: "₱3,200 - ₱3,650",
    category: "Accessories",
    tag: "UPS 700VA",
  },
  {
    id: 702,
    name: "APC Easy UPS BVX1200LI-MS 1200VA / 650W AVR",
    brand: "APC",
    options: "1200VA | 6x Outlets | Surge Rating 273J",
    priceMin: 6500,
    priceMax: 7200,
    priceDisplay: "₱6,500 - ₱7,200",
    category: "Accessories",
    tag: "UPS 1200VA",
  },
  {
    id: 703,
    name: "Omni 4-Gang Surge Protector Power Strip (WSC-400)",
    brand: "Omni",
    options: "4 Outlets | Circuit Breaker | 3-Meter Cord",
    priceMin: 650,
    priceMax: 820,
    priceDisplay: "₱650 - ₱820",
    category: "Accessories",
    tag: "Surge Protection",
  },
  {
    id: 704,
    name: "DeepCool Multi Core X6 Four-Fan Laptop Cooler",
    brand: "DeepCool",
    options: 'Dual 140mm + Dual 100mm Fans | Up to 15.6"',
    priceMin: 1250,
    priceMax: 1550,
    priceDisplay: "₱1,250 - ₱1,550",
    category: "Accessories",
    tag: "Laptop Cooling",
  },
  {
    id: 705,
    name: "Aluminum Folding Ergonomic Laptop Stand",
    brand: "Generic",
    options: "6 Height Adjustments | Heat Dissipation",
    priceMin: 350,
    priceMax: 500,
    priceDisplay: "₱350 - ₱500",
    category: "Accessories",
    tag: "Ergonomic Stand",
  },
  {
    id: 706,
    name: "UGREEN 5-in-1 USB-C Hub (4K HDMI, 3x USB 3.0, 100W PD)",
    brand: "UGREEN",
    options: "Aluminum Alloy | 100W Pass-Through Power",
    priceMin: 1050,
    priceMax: 1290,
    priceDisplay: "₱1,050 - ₱1,290",
    category: "Accessories",
    tag: "USB-C Dock",
  },
  {
    id: 707,
    name: 'Gas Spring Single Monitor Arm Stand (17"-32")',
    brand: "North Bayou",
    options: "VESA 75x75/100x100 | Supports 2kg-9kg",
    priceMin: 1250,
    priceMax: 1650,
    priceDisplay: "₱1,250 - ₱1,650",
    category: "Accessories",
    tag: "Monitor Arm",
  },
  {
    id: 708,
    name: "Electric Cordless Air Duster for PC Cleaning",
    brand: "Generic",
    options: "51,000 RPM Brushless Motor | Rechargeable",
    priceMin: 1100,
    priceMax: 1500,
    priceDisplay: "₱1,100 - ₱1,500",
    category: "Accessories",
    tag: "PC Care",
  },

  // -------------------------------------------------------------------------
  // 8. GRAPHICS CARDS (GPUS)
  // -------------------------------------------------------------------------
  {
    id: 801,
    name: "NVIDIA GeForce GT 710 2GB DDR3",
    brand: "Asus / Gigabyte",
    options: "Low Profile | HDMI / DVI / VGA",
    priceMin: 2200,
    priceMax: 2600,
    priceDisplay: "₱2,200 - ₱2,600",
    category: "GPUs",
    tag: "Display Output",
  },
  {
    id: 802,
    name: "NVIDIA GeForce GT 1030 2GB GDDR5",
    brand: "Asus Phoenix",
    options: "2GB GDDR5 | Low Power (No PCIe Cable Needed)",
    priceMin: 4100,
    priceMax: 4800,
    priceDisplay: "₱4,100 - ₱4,800",
    category: "GPUs",
    tag: "Budget Card",
  },
  {
    id: 803,
    name: "NVIDIA GeForce GTX 1650 4GB GDDR6",
    brand: "MSI Ventus / Asus TUF",
    options: "4GB GDDR6 | 75W PCIe Powered",
    priceMin: 7500,
    priceMax: 8500,
    priceDisplay: "₱7,500 - ₱8,500",
    category: "GPUs",
    tag: "1080p Esports",
  },
  {
    id: 804,
    name: "NVIDIA GeForce RTX 3050 6GB GDDR6",
    brand: "Asus Dual",
    options: "6GB GDDR6 | Ray Tracing & DLSS 2",
    priceMin: 10500,
    priceMax: 11800,
    priceDisplay: "₱10,500 - ₱11,800",
    category: "GPUs",
    tag: "RTX Entry",
  },
  {
    id: 805,
    name: "NVIDIA GeForce RTX 4060 8GB GDDR6",
    brand: "Gigabyte Eagle / MSI Ventus",
    options: "8GB GDDR6 | Ada Lovelace | DLSS 3 Frame Gen",
    priceMin: 18200,
    priceMax: 20500,
    priceDisplay: "₱18,200 - ₱20,500",
    category: "GPUs",
    tag: "Best 1080p GPU",
  },
  {
    id: 806,
    name: "NVIDIA GeForce RTX 4060 Ti 8GB GDDR6",
    brand: "Asus TUF / MSI Gaming X",
    options: "8GB GDDR6 | 1440p DLSS 3 Ready",
    priceMin: 24200,
    priceMax: 27000,
    priceDisplay: "₱24,200 - ₱27,000",
    category: "GPUs",
    tag: "DLSS 3 Powerhouse",
  },
  {
    id: 807,
    name: "NVIDIA GeForce RTX 4070 SUPER 12GB GDDR6X",
    brand: "Asus Dual / Gigabyte Aero",
    options: "12GB GDDR6X | 7168 CUDA Cores",
    priceMin: 41500,
    priceMax: 45500,
    priceDisplay: "₱41,500 - ₱45,500",
    category: "GPUs",
    tag: "1440p Beast",
  },
  {
    id: 808,
    name: "AMD Radeon RX 6600 8GB GDDR6",
    brand: "Sapphire Pulse / PowerColor",
    options: "8GB GDDR6 | 132W TDP Value Champion",
    priceMin: 12500,
    priceMax: 14200,
    priceDisplay: "₱12,500 - ₱14,200",
    category: "GPUs",
    tag: "Value King",
  },
  {
    id: 809,
    name: "AMD Radeon RX 7600 8GB GDDR6",
    brand: "Sapphire Pulse / Gigabyte",
    options: "8GB GDDR6 | RDNA 3 | AV1 Hardware Encoder",
    priceMin: 16200,
    priceMax: 18000,
    priceDisplay: "₱16,200 - ₱18,000",
    category: "GPUs",
    tag: "RDNA 3 Gaming",
  },
  {
    id: 810,
    name: "AMD Radeon RX 7800 XT 16GB GDDR6",
    brand: "Sapphire Pure / PowerColor",
    options: "16GB GDDR6 | 256-bit Bus | 1440p Max",
    priceMin: 31500,
    priceMax: 35000,
    priceDisplay: "₱31,500 - ₱35,000",
    category: "GPUs",
    tag: "16GB VRAM Leader",
  },
  {
    id: 811,
    name: "Intel Arc A750 8GB GDDR6",
    brand: "ASRock Challenger",
    options: "8GB GDDR6 | Xe-HPG Architecture | AV1",
    priceMin: 11800,
    priceMax: 13500,
    priceDisplay: "₱11,800 - ₱13,500",
    category: "GPUs",
    tag: "Intel Arc",
  },

  // -------------------------------------------------------------------------
  // 9. PC CASES
  // -------------------------------------------------------------------------
  {
    id: 901,
    name: "Inplay Meteor 03 Micro-ATX Gaming Case",
    brand: "Inplay",
    options: "mATX | Acrylic Side Panel | Mesh Front",
    priceMin: 950,
    priceMax: 1200,
    priceDisplay: "₱950 - ₱1,200",
    category: "Cases",
    tag: "Budget Case",
  },
  {
    id: 902,
    name: "Montech AIR 100 ARGB Micro-ATX Case",
    brand: "Montech",
    options: "mATX | 4x Pre-installed ARGB Fans | Glass",
    priceMin: 2400,
    priceMax: 2800,
    priceDisplay: "₱2,400 - ₱2,800",
    category: "Cases",
    tag: "High Airflow",
  },
  {
    id: 903,
    name: "Montech AIR 903 MAX ATX Mesh Case",
    brand: "Montech",
    options: "ATX | 4x 140mm PWM ARGB Fans | GPU clearance 400mm",
    priceMin: 2900,
    priceMax: 3400,
    priceDisplay: "₱2,900 - ₱3,400",
    category: "Cases",
    tag: "Top Airflow",
  },
  {
    id: 904,
    name: "Tecware Flatline Micro-ATX Case",
    brand: "Tecware",
    options: "mATX | High Airflow Mesh Front | 4x Fans",
    priceMin: 2100,
    priceMax: 2450,
    priceDisplay: "₱2,100 - ₱2,450",
    category: "Cases",
    tag: "Sleek Mesh",
  },
  {
    id: 905,
    name: "NZXT H5 Flow (2024 Edition) Mid-Tower",
    brand: "NZXT",
    options: "ATX | Perforated Front Panel | Clean Cable Channels",
    priceMin: 4500,
    priceMax: 5200,
    priceDisplay: "₱4,500 - ₱5,200",
    category: "Cases",
    tag: "Minimalist ATX",
  },
  {
    id: 906,
    name: "Montech King 95 Pro Panoramic Glass Case",
    brand: "Montech",
    options: "Curved Tempered Glass | 6x ARGB PWM Fans Included",
    priceMin: 6200,
    priceMax: 7100,
    priceDisplay: "₱6,200 - ₱7,100",
    category: "Cases",
    tag: "Fishtank Showcase",
  },

  // -------------------------------------------------------------------------
  // 10. COOLING SOLUTIONS
  // -------------------------------------------------------------------------
  {
    id: 1001,
    name: "DeepCool AG400 Single-Tower CPU Air Cooler",
    brand: "DeepCool",
    options: "4 Heatpipes | 120mm Fan | AM4/AM5/LGA1700",
    priceMin: 1100,
    priceMax: 1350,
    priceDisplay: "₱1,100 - ₱1,350",
    category: "Cooling",
    tag: "Air Cooler",
  },
  {
    id: 1002,
    name: "Thermalright Assassin X 120 Refined SE ARGB",
    brand: "Thermalright",
    options: "4 Direct Heatpipes | 120mm ARGB Fan",
    priceMin: 950,
    priceMax: 1250,
    priceDisplay: "₱950 - ₱1,250",
    category: "Cooling",
    tag: "Budget ARGB",
  },
  {
    id: 1003,
    name: "Thermalright Peerless Assassin 120 SE Dual-Tower",
    brand: "Thermalright",
    options: "6 Heatpipes | Dual 120mm Fans | Exceptional Cooling",
    priceMin: 2100,
    priceMax: 2500,
    priceDisplay: "₱2,100 - ₱2,500",
    category: "Cooling",
    tag: "Dual-Tower King",
  },
  {
    id: 1004,
    name: "DeepCool LE520 240mm ARGB AIO Liquid Cooler",
    brand: "DeepCool",
    options: "240mm Radiator | Anti-Leak Pump | Dual ARGB Fans",
    priceMin: 3500,
    priceMax: 4100,
    priceDisplay: "₱3,500 - ₱4,100",
    category: "Cooling",
    tag: "240mm Liquid",
  },
  {
    id: 1005,
    name: "Thermalright Frozen Notte 360 ARGB Liquid Cooler",
    brand: "Thermalright",
    options: "360mm Radiator | Triple 120mm PWM Fans",
    priceMin: 4200,
    priceMax: 4800,
    priceDisplay: "₱4,200 - ₱4,800",
    category: "Cooling",
    tag: "360mm AIO",
  },
  {
    id: 1006,
    name: "Thermalright TL-C12C-S 120mm ARGB Fan (3-Pack)",
    brand: "Thermalright",
    options: "3x 120mm PWM ARGB Fans | Daisy-Chain Connectors",
    priceMin: 750,
    priceMax: 950,
    priceDisplay: "₱750 - ₱950",
    category: "Cooling",
    tag: "Fan 3-Pack",
  },

  // -------------------------------------------------------------------------
  // 11. MONITORS & DISPLAY PANELS
  // -------------------------------------------------------------------------
  {
    id: 1101,
    name: 'Nvision N200HD 19.5" HD+ LED Monitor',
    brand: "Nvision",
    options: "1600x900 | 60Hz | VGA & HDMI",
    priceMin: 1850,
    priceMax: 2200,
    priceDisplay: "₱1,850 - ₱2,200",
    category: "Monitors",
    tag: "Office Display",
  },
  {
    id: 1102,
    name: 'AOC 22B30HM2 21.5" FHD 100Hz Monitor',
    brand: "AOC",
    options: "1920x1080 | 100Hz | Low Blue Light",
    priceMin: 3700,
    priceMax: 4200,
    priceDisplay: "₱3,700 - ₱4,200",
    category: "Monitors",
    tag: "100Hz Work",
  },
  {
    id: 1103,
    name: 'Xiaomi Gaming Monitor G24i 23.8" 180Hz Fast IPS',
    brand: "Xiaomi",
    options: "1080p | 180Hz | 1ms GTG Fast IPS",
    priceMin: 5900,
    priceMax: 6600,
    priceDisplay: "₱5,900 - ₱6,600",
    category: "Monitors",
    tag: "180Hz Fast IPS",
  },
  {
    id: 1104,
    name: 'AOC 24G11ZE 23.8" 180Hz Fast IPS Gaming Monitor',
    brand: "AOC",
    options: "1920x1080 | 180Hz | HDR10 Ready",
    priceMin: 6500,
    priceMax: 7200,
    priceDisplay: "₱6,500 - ₱7,200",
    category: "Monitors",
    tag: "Esports 180Hz",
  },
  {
    id: 1105,
    name: 'ViewSonic VX2728-2K 27" QHD 180Hz IPS Display',
    brand: "ViewSonic",
    options: "2560x1440 2K QHD | 180Hz | 0.5ms MPRT",
    priceMin: 11500,
    priceMax: 13200,
    priceDisplay: "₱11,500 - ₱13,200",
    category: "Monitors",
    tag: "1440p Gaming",
  },

  // -------------------------------------------------------------------------
  // 12. PERIPHERALS (KEYBOARD, MOUSE, AUDIO)
  // -------------------------------------------------------------------------
  {
    id: 1201,
    name: "A4Tech OP-620D USB Optical Mouse",
    brand: "A4Tech",
    options: "1000 DPI | Double Click Key | Durable",
    priceMin: 180,
    priceMax: 250,
    priceDisplay: "₱180 - ₱250",
    category: "Peripherals",
    tag: "Office Mouse",
  },
  {
    id: 1202,
    name: "A4Tech KRS-83 USB Metallic Keycaps Keyboard",
    brand: "A4Tech",
    options: "Membrane | Natural A-Shape | Water Drain Holes",
    priceMin: 350,
    priceMax: 450,
    priceDisplay: "₱350 - ₱450",
    category: "Peripherals",
    tag: "Office Keyboard",
  },
  {
    id: 1203,
    name: "Redragon Fizz K617 60% RGB Mechanical Keyboard",
    brand: "Redragon",
    options: "61 Keys | Hot-Swappable Red Switches | Type-C",
    priceMin: 1250,
    priceMax: 1550,
    priceDisplay: "₱1,250 - ₱1,550",
    category: "Peripherals",
    tag: "60% Mechanical",
  },
  {
    id: 1204,
    name: "AULA F75 Tri-Mode Wireless Mechanical Keyboard",
    brand: "AULA",
    options: "75% Layout | Pre-lubed Switches | Gasket Mount",
    priceMin: 2350,
    priceMax: 2750,
    priceDisplay: "₱2,350 - ₱2,750",
    category: "Peripherals",
    tag: "Gasket Wireless",
  },
  {
    id: 1205,
    name: "Razer DeathAdder Essential Wired Gaming Mouse",
    brand: "Razer",
    options: "6400 DPI Optical Sensor | 5 Buttons",
    priceMin: 850,
    priceMax: 1100,
    priceDisplay: "₱850 - ₱1,100",
    category: "Peripherals",
    tag: "Razer Ergonomic",
  },
  {
    id: 1206,
    name: "Logitech G102 Lightsync RGB Gaming Mouse",
    brand: "Logitech",
    options: "8000 DPI Sensor | 6 Buttons | Custom RGB",
    priceMin: 950,
    priceMax: 1200,
    priceDisplay: "₱950 - ₱1,200",
    category: "Peripherals",
    tag: "Logitech Best Seller",
  },
  {
    id: 1207,
    name: "VXE R1 Ultra-Lightweight Wireless Mouse (49g)",
    brand: "VXE",
    options: "PAW3395 Sensor (26K DPI) | 49g Weight",
    priceMin: 1250,
    priceMax: 1600,
    priceDisplay: "₱1,250 - ₱1,600",
    category: "Peripherals",
    tag: "Ultra Light 49g",
  },
  {
    id: 1208,
    name: "HyperX Cloud II Gaming Headset 7.1 Surround",
    brand: "HyperX",
    options: "53mm Drivers | Memory Foam Cushion | USB Sound Card",
    priceMin: 3400,
    priceMax: 4100,
    priceDisplay: "₱3,400 - ₱4,100",
    category: "Peripherals",
    tag: "Gaming Headset",
  },
  {
    id: 1209,
    name: "Fifine K669B USB Condenser Microphone",
    brand: "Fifine",
    options: "Cardioid Pattern | Heavy-Duty Tripod | Gain Dial",
    priceMin: 1350,
    priceMax: 1650,
    priceDisplay: "₱1,350 - ₱1,650",
    category: "Peripherals",
    tag: "USB Mic",
  },

  // -------------------------------------------------------------------------
  // 13. SOFTWARE & DIGITAL LICENSES
  // -------------------------------------------------------------------------
  {
    id: 1301,
    name: "Windows 11 Home 64-bit OEM Digital Key",
    brand: "Microsoft",
    options: "Lifetime Single PC License | Digital Activation",
    priceMin: 850,
    priceMax: 1100,
    priceDisplay: "₱850 - ₱1,100",
    category: "Software",
    tag: "OS License",
  },
  {
    id: 1302,
    name: "Windows 11 Professional 64-bit Digital Key",
    brand: "Microsoft",
    options: "Unlocks BitLocker, Remote Desktop & Sandbox",
    priceMin: 1100,
    priceMax: 1450,
    priceDisplay: "₱1,100 - ₱1,450",
    category: "Software",
    tag: "Windows 11 Pro",
  },
  {
    id: 1303,
    name: "Microsoft Office 2021 Home & Student (Lifetime)",
    brand: "Microsoft",
    options: "Word, Excel, PowerPoint for 1 PC / Mac",
    priceMin: 3200,
    priceMax: 3800,
    priceDisplay: "₱3,200 - ₱3,800",
    category: "Software",
    tag: "Office 2021",
  },
  {
    id: 1304,
    name: "Kaspersky Internet Security 1 PC (1 Year Key)",
    brand: "Kaspersky",
    options: "1-Year License | Real-time Anti-Malware",
    priceMin: 450,
    priceMax: 650,
    priceDisplay: "₱450 - ₱650",
    category: "Software",
    tag: "Antivirus",
  },
];

let cart = [];

// DOM Elements
const productsTbody = document.getElementById("products-tbody");
const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");
const priceSelect = document.getElementById("price-select");
const noResultsMsg = document.getElementById("no-results");

const cartToggleBtn = document.getElementById("cart-toggle-btn");
const cartModal = document.getElementById("cart-modal");
const cartCloseBtn = document.getElementById("cart-close-btn");
const cartCountBadge = document.getElementById("cart-count-badge");
const cartItemsContainer = document.getElementById("cart-items-container");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartInstallationFeeEl = document.getElementById("cart-installation-fee");
const cartTotalEl = document.getElementById("cart-total");
const installationAddonCheckbox = document.getElementById(
  "installation-addon-checkbox",
);

const whatsappBtn = document.getElementById("whatsapp-inquire-btn");
const copyBtn = document.getElementById("copy-inquire-btn");

// Initialize Catalog
document.addEventListener("DOMContentLoaded", () => {
  // Only render products if we are on the products page (where the table exists)
  if (document.getElementById("products-tbody")) {
    renderProducts(productsData);
  }

  // Always update the cart UI / badge count on any page
  updateCartUI();
});

// Filter Listeners
if (searchInput) searchInput.addEventListener("input", filterProducts);
if (categorySelect) categorySelect.addEventListener("change", filterProducts);
if (priceSelect) priceSelect.addEventListener("change", filterProducts);

// Cart Modal Listeners
if (cartToggleBtn)
  cartToggleBtn.addEventListener("click", () =>
    cartModal.classList.remove("hidden"),
  );
if (cartCloseBtn)
  cartCloseBtn.addEventListener("click", () =>
    cartModal.classList.add("hidden"),
  );
if (installationAddonCheckbox)
  installationAddonCheckbox.addEventListener("change", updateCartSummary);

if (whatsappBtn) whatsappBtn.addEventListener("click", sendWhatsAppInquiry);
if (copyBtn) copyBtn.addEventListener("click", copyOrderSummary);

// Render Products Table Rows
function renderProducts(items) {
  if (!productsTbody) return;
  productsTbody.innerHTML = "";

  if (items.length === 0) {
    if (noResultsMsg) noResultsMsg.classList.remove("hidden");
    return;
  }

  if (noResultsMsg) noResultsMsg.classList.add("hidden");

  items.forEach((product) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="product-name-cell">
        <strong>${product.name}</strong>
        <span class="product-tag">${product.tag}</span>
      </td>
      <td>${product.brand}</td>
      <td>${product.options}</td>
      <td class="price-text">${product.priceDisplay}</td>
      <td class="text-center">
        <button class="btn-inquire" onclick="addToCart(${product.id})">
          Inquire
        </button>
      </td>
    `;
    productsTbody.appendChild(tr);
  });
}

// Filter Function
function filterProducts() {
  const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : "";
  const selectedCategory = categorySelect ? categorySelect.value : "all";
  const selectedPrice = priceSelect ? priceSelect.value : "all";

  const filtered = productsData.filter((item) => {
    // Search match
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      item.brand.toLowerCase().includes(searchTerm) ||
      item.options.toLowerCase().includes(searchTerm) ||
      item.tag.toLowerCase().includes(searchTerm);

    // Category match
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    // Price match
    let matchesPrice = true;
    if (selectedPrice === "under-2k") matchesPrice = item.priceMin < 2000;
    else if (selectedPrice === "2k-5k")
      matchesPrice = item.priceMin >= 2000 && item.priceMin <= 5000;
    else if (selectedPrice === "5k-15k")
      matchesPrice = item.priceMin > 5000 && item.priceMin <= 15000;
    else if (selectedPrice === "above-15k")
      matchesPrice = item.priceMax > 15000;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  renderProducts(filtered);
}

// Add Item to Inquiry Cart
window.addToCart = function (productId) {
  const item = productsData.find((p) => p.id === productId);
  if (!item) return;

  const existing = cart.find((c) => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCartUI();
  saveCart();

  // Automatically redirect to cart page upon inquiring
  window.location.href = "cart.html";
};

// Remove Item from Cart
window.removeFromCart = function (productId) {
  cart = cart.filter((c) => c.id !== productId);
  updateCartUI();
  saveCart();
};

// Update Cart Display & Totals
function updateCartUI() {
  if (cartCountBadge)
    cartCountBadge.textContent = cart.reduce((acc, i) => acc + i.qty, 0);

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<p style="color:#94a3b8; text-align:center;">Your inquiry cart is empty.</p>';
  } else {
    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item-row">
        <div class="cart-item-info">
          <h4>${item.name} (${item.qty}x)</h4>
          <span>${item.priceDisplay}</span>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `,
      )
      .join("");
  }

  updateCartSummary();
}

function updateCartSummary() {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.priceMin * item.qty,
    0,
  );
  const installationFee =
    installationAddonCheckbox &&
    installationAddonCheckbox.checked &&
    cart.length > 0
      ? 350
      : 0;
  const total = subtotal + installationFee;

  if (cartSubtotalEl)
    cartSubtotalEl.textContent = `₱${subtotal.toLocaleString()}`;
  if (cartInstallationFeeEl)
    cartInstallationFeeEl.textContent = `₱${installationFee.toLocaleString()}`;
  if (cartTotalEl) cartTotalEl.textContent = `₱${total.toLocaleString()}`;
}

// Generate Inquiry Message
function buildInquiryText() {
  if (cart.length === 0)
    return "Hello Tech On-Call! I would like to inquire about your PC repair and hardware services.";

  let text =
    "Hello Tech On-Call! I would like to inquire about purchasing/installing the following items:\n\n";
  cart.forEach((item, index) => {
    text += `${index + 1}. ${item.name} (${item.options}) - ${item.priceDisplay}\n`;
  });

  if (installationAddonCheckbox && installationAddonCheckbox.checked) {
    text += "\n🛠️ Added: On-Site Technical Installation Service (+₱350)\n";
  }

  const totalText = cartTotalEl ? cartTotalEl.textContent : "₱0";
  text += `\nEstimated Total: ${totalText}\n`;
  text += "\nAre these available for pickup/installation in Manolo Fortich?";
  return text;
}

function sendWhatsAppInquiry() {
  const msg = encodeURIComponent(buildInquiryText());
  window.open(`https://wa.me/639161839664?text=${msg}`, "_blank");
}

function copyOrderSummary() {
  navigator.clipboard.writeText(buildInquiryText()).then(() => {
    alert(
      "Inquiry summary copied to clipboard! You can now paste it into your messaging app.",
    );
  });
}
function saveCart() {
  localStorage.setItem("techOnCallCart", JSON.stringify(cart));
}
