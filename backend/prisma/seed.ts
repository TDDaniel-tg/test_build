import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const workTypes = [
  { id: 1, name: 'Земляные работы' },
  { id: 2, name: 'Бетонирование' },
  { id: 3, name: 'Кладка кирпичная' },
  { id: 4, name: 'Монтаж металлоконструкций' },
  { id: 5, name: 'Кровельные работы' },
  { id: 6, name: 'Штукатурные работы' },
  { id: 7, name: 'Малярные работы' },
  { id: 8, name: 'Электромонтажные работы' },
  { id: 9, name: 'Сантехнические работы' },
  { id: 10, name: 'Отделочные работы' },
  { id: 11, name: 'Гидроизоляция' },
  { id: 12, name: 'Устройство полов' },
  { id: 13, name: 'Монтаж окон и дверей' },
  { id: 14, name: 'Благоустройство территории' },
  { id: 15, name: 'Демонтажные работы' },
];

async function main() {
  console.log('Seeding work types...');

  for (const workType of workTypes) {
    await prisma.workType.upsert({
      where: { id: workType.id },
      update: { name: workType.name },
      create: { id: workType.id, name: workType.name },
    });
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
