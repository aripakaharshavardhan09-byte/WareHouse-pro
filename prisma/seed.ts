import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding SmartFulfill X Database with E-Commerce Products...');

  // Clean existing tables
  await prisma.decisionLog.deleteMany();
  await prisma.exception.deleteMany();
  await prisma.alert.deleteMany();
  await prisma.dispatch.deleteMany();
  await prisma.qualityCheck.deleteMany();
  await prisma.pickingTask.deleteMany();
  await prisma.inventoryAllocation.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.picker.deleteMany();
  await prisma.packingStation.deleteMany();
  await prisma.inventoryMovement.deleteMany();
  await prisma.inventory.deleteMany();
  await prisma.product.deleteMany();
  await prisma.bin.deleteMany();
  await prisma.rack.deleteMany();
  await prisma.zone.deleteMany();
  await prisma.warehouse.deleteMany();

  // 1. Warehouse
  const warehouse = await prisma.warehouse.create({
    data: {
      name: 'SmartFulfill X Apex E-Commerce Command Center',
      code: 'WH-NORTH-01',
      address: '100 E-Commerce Fulfillment Parkway, Tech Hub',
      totalArea: 35000,
      capacity: 2500,
    },
  });

  // 2. Zones
  const zoneA = await prisma.zone.create({
    data: {
      warehouseId: warehouse.id,
      code: 'ZONE-A',
      name: 'Zone A (High Demand Electronics)',
      type: 'HIGH_DEMAND',
      color: '#10b981',
      boundsX: -15,
      boundsZ: -10,
      width: 12,
      length: 20,
    },
  });

  const zoneB = await prisma.zone.create({
    data: {
      warehouseId: warehouse.id,
      code: 'ZONE-B',
      name: 'Zone B (Apparel & Footwear)',
      type: 'BULK',
      color: '#f59e0b',
      boundsX: 5,
      boundsZ: -10,
      width: 12,
      length: 20,
    },
  });

  const zoneC = await prisma.zone.create({
    data: {
      warehouseId: warehouse.id,
      code: 'ZONE-C',
      name: 'Zone C (High-Value Premium Tech)',
      type: 'COLD_STORAGE',
      color: '#00f0ff',
      boundsX: -15,
      boundsZ: 12,
      width: 12,
      length: 15,
    },
  });

  const zoneD = await prisma.zone.create({
    data: {
      warehouseId: warehouse.id,
      code: 'ZONE-D',
      name: 'Zone D (Reserve Vault)',
      type: 'RESERVE',
      color: '#8b5cf6',
      boundsX: 5,
      boundsZ: 12,
      width: 12,
      length: 15,
    },
  });

  // 3. Racks & Bins
  const rackDefs = [
    { code: 'Rack A-01', zoneId: zoneA.id, posX: -16, posZ: -12, aisle: 'Aisle 1' },
    { code: 'Rack A-02', zoneId: zoneA.id, posX: -12, posZ: -12, aisle: 'Aisle 1' },
    { code: 'Rack A-03', zoneId: zoneA.id, posX: -16, posZ: -4, aisle: 'Aisle 2' },
    { code: 'Rack A-04', zoneId: zoneA.id, posX: -12, posZ: -4, aisle: 'Aisle 2' },

    { code: 'Rack B-01', zoneId: zoneB.id, posX: 4, posZ: -12, aisle: 'Aisle 3' },
    { code: 'Rack B-02', zoneId: zoneB.id, posX: 8, posZ: -12, aisle: 'Aisle 3' },
    { code: 'Rack B-03', zoneId: zoneB.id, posX: 4, posZ: -4, aisle: 'Aisle 4' },
    { code: 'Rack B-04', zoneId: zoneB.id, posX: 8, posZ: -4, aisle: 'Aisle 4' },
  ];

  const createdRacks = [];
  for (const rDef of rackDefs) {
    const rack = await prisma.rack.create({
      data: {
        zoneId: rDef.zoneId,
        code: rDef.code,
        aisle: rDef.aisle,
        posX: rDef.posX,
        posY: 0,
        posZ: rDef.posZ,
        levels: 4,
        sections: 6,
        capacity: 24,
      },
    });
    createdRacks.push(rack);

    for (let lvl = 1; lvl <= 2; lvl++) {
      for (let sec = 1; sec <= 2; sec++) {
        const binCode = `${rDef.code.replace('Rack ', '')}-${lvl.toString().padStart(2, '0')}-${sec.toString().padStart(2, '0')}`;
        await prisma.bin.create({
          data: {
            rackId: rack.id,
            code: binCode,
            level: lvl,
            section: sec,
            maxWeight: 500,
            status: lvl === 1 && sec === 1 ? 'OCCUPIED' : 'RESERVED',
          },
        });
      }
    }
  }

  const allBins = await prisma.bin.findMany();

  // 4. Amazon / Flipkart Style Popular E-Commerce Products
  const productsData = [
    {
      sku: 'WH-IPHONE15',
      name: 'Apple iPhone 15 Pro Max (256GB Natural Titanium)',
      category: 'Smartphones & Electronics',
      abcClass: 'A',
      price: 1199.00,
      weight: 0.22,
      dimensions: '16 x 8 x 1 cm',
      reorderLevel: 100,
      dailyDemand: 48.0,
      imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&auto=format&fit=crop&q=80',
    },
    {
      sku: 'WH-SONYXM5',
      name: 'Sony WH-1000XM5 Wireless Noise-Canceling Headphones',
      category: 'Audio & Accessories',
      abcClass: 'A',
      price: 399.99,
      weight: 0.25,
      dimensions: '22 x 18 x 7 cm',
      reorderLevel: 100,
      dailyDemand: 35.0,
      imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&auto=format&fit=crop&q=80',
    },
    {
      sku: 'WH-WATCHU2',
      name: 'Apple Watch Ultra 2 (GPS + Cellular 49mm)',
      category: 'Wearables',
      abcClass: 'A',
      price: 799.00,
      weight: 0.15,
      dimensions: '12 x 12 x 8 cm',
      reorderLevel: 80,
      dailyDemand: 22.0,
      imageUrl: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?w=400&auto=format&fit=crop&q=80',
    },
    {
      sku: 'WH-JORDAN1',
      name: 'Nike Air Jordan 1 Retro High OG Sneakers',
      category: 'Apparel & Footwear',
      abcClass: 'B',
      price: 180.00,
      weight: 1.2,
      dimensions: '35 x 24 x 13 cm',
      reorderLevel: 150,
      dailyDemand: 60.0,
      imageUrl: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400&auto=format&fit=crop&q=80',
    },
    {
      sku: 'WH-PS5SLIM',
      name: 'PlayStation 5 Slim Digital Console (1TB SSD)',
      category: 'Gaming Consoles',
      abcClass: 'A',
      price: 449.99,
      weight: 3.2,
      dimensions: '38 x 26 x 10 cm',
      reorderLevel: 50,
      dailyDemand: 30.0,
      imageUrl: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&auto=format&fit=crop&q=80',
    },
    {
      sku: 'WH-MACBOOK16',
      name: 'MacBook Pro 16" M3 Max (36GB RAM, 1TB SSD)',
      category: 'Laptops & Computers',
      abcClass: 'A',
      price: 3499.00,
      weight: 2.14,
      dimensions: '36 x 25 x 2 cm',
      reorderLevel: 40,
      dailyDemand: 15.0,
      imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop&q=80',
    },
  ];

  const createdProducts = [];
  for (const pData of productsData) {
    const prod = await prisma.product.create({ data: pData });
    createdProducts.push(prod);
  }

  // 5. Inventories
  await prisma.inventory.create({
    data: { binId: allBins[0].id, productId: createdProducts[0].id, availableQty: 184, reservedQty: 42, damagedQty: 3 },
  });

  await prisma.inventory.create({
    data: { binId: allBins[1].id, productId: createdProducts[1].id, availableQty: 12, reservedQty: 5, damagedQty: 0 },
  });

  await prisma.inventory.create({
    data: { binId: allBins[2].id, productId: createdProducts[2].id, availableQty: 95, reservedQty: 30, damagedQty: 1 },
  });

  await prisma.inventory.create({
    data: { binId: allBins[3].id, productId: createdProducts[3].id, availableQty: 210, reservedQty: 50, damagedQty: 0 },
  });

  // 6. Pickers
  const picker1 = await prisma.picker.create({
    data: { name: 'Alex Rivera', code: 'P-01', status: 'PICKING', currentZone: 'ZONE-A', accuracy: 99.2, pickRate: 52.0 },
  });

  // 7. Orders
  const now = new Date();

  const order1042 = await prisma.order.create({
    data: {
      warehouseId: warehouse.id,
      orderNumber: 'ORD-1042',
      customerName: 'AeroTech Systems Corp (Amazon Business)',
      customerTier: 'VIP',
      currentStage: 'PICKING',
      priorityScore: 92,
      priorityReason: 'Dispatch deadline in 24m | High VIP Priority | Stock Available | Short Route',
      riskStatus: 'CRITICAL',
      slaDeadline: new Date(now.getTime() + 24 * 60 * 1000),
      pickerId: picker1.id,
    },
  });

  await prisma.orderItem.createMany({
    data: [
      { orderId: order1042.id, productId: createdProducts[0].id, quantity: 5, pickedQty: 3, status: 'PICKED' },
      { orderId: order1042.id, productId: createdProducts[1].id, quantity: 2, pickedQty: 0, status: 'PENDING' },
    ],
  });

  const order1001 = await prisma.order.create({
    data: {
      warehouseId: warehouse.id,
      orderNumber: 'ORD-1001',
      customerName: 'CyberDyne Retail (Flipkart SuperSeller)',
      customerTier: 'VIP',
      currentStage: 'INVENTORY_CHECKED',
      priorityScore: 88,
      priorityReason: 'Stock shortage of iPhone 15; Smart Allocation pending confirmation',
      riskStatus: 'WARNING',
      slaDeadline: new Date(now.getTime() + 35 * 60 * 1000),
    },
  });

  await prisma.orderItem.create({
    data: { orderId: order1001.id, productId: createdProducts[0].id, quantity: 10, pickedQty: 0, status: 'PENDING' },
  });

  console.log('SmartFulfill X database successfully re-seeded with e-commerce products!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
