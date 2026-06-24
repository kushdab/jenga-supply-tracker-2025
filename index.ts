enum MaterialType {
  CEMENT = 'Cement',
  REBAR = 'Rebar',
  SAND = 'Sand',
  GRAVEL = 'Gravel',
  BRICKS = 'Bricks'
}

interface Material {
  id: string;
  type: MaterialType;
  unit: string;
}

interface Site {
  id: string;
  name: string;
  location: string;
}

interface Delivery {
  id: string;
  siteId: string;
  materialId: string;
  quantity: number;
  deliveryDate: Date;
  status: 'PENDING' | 'DELIVERED' | 'CANCELLED';
}

class JengaSupplyTracker {
  private sites: Site[] = [];
  private materials: Material[] = [];
  private deliveries: Delivery[] = [];

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    this.sites = [
      { id: 'S1', name: 'Skyline Tower', location: 'Downtown' },
      { id: 'S2', name: 'River View Plaza', location: 'North Bank' }
    ];

    this.materials = [
      { id: 'M1', type: MaterialType.CEMENT, unit: 'Bags' },
      { id: 'M2', type: MaterialType.REBAR, unit: 'Tons' },
      { id: 'M3', type: MaterialType.SAND, unit: 'Cubic Meters' }
    ];
  }

  public addDelivery(delivery: Omit<Delivery, 'id'>): void {
    const newDelivery = {
      ...delivery,
      id: `DEL-${Math.floor(Math.random() * 10000)}`
    };
    this.deliveries.push(newDelivery);
  }

  public getSiteInventory(siteId: string) {
    const site = this.sites.find(s => s.id === siteId);
    if (!site) throw new Error('Site not found');

    const siteDeliveries = this.deliveries.filter(
      d => d.siteId === siteId && d.status === 'DELIVERED'
    );

    const inventory = this.materials.map(mat => {
      const total = siteDeliveries
        .filter(d => d.materialId === mat.id)
        .reduce((sum, d) => sum + d.quantity, 0);
      return { material: mat.type, total, unit: mat.unit };
    });

    return {
      siteName: site.name,
      inventory
    };
  }

  public displayDashboard() {
    console.log('--- JENGA SUPPLY TRACKER 2025 ---');
    this.sites.forEach(site => {
      const report = this.getSiteInventory(site.id);
      console.log(`\nSite: ${report.siteName}`);
      report.inventory.forEach(item => {
        console.log(` - ${item.material}: ${item.total} ${item.unit}`);
      });
    });
  }
}

// Usage Demo
const tracker = new JengaSupplyTracker();

// Add mock deliveries
tracker.addDelivery({
  siteId: 'S1',
  materialId: 'M1',
  quantity: 500,
  deliveryDate: new Date(),
  status: 'DELIVERED'
});

tracker.addDelivery({
  siteId: 'S1',
  materialId: 'M2',
  quantity: 15,
  deliveryDate: new Date(),
  status: 'DELIVERED'
});

tracker.addDelivery({
  siteId: 'S2',
  materialId: 'M1',
  quantity: 200,
  deliveryDate: new Date(),
  status: 'DELIVERED'
});

tracker.displayDashboard();