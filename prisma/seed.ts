import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';

const prisma = new PrismaClient();

const parseBoolean = (val: string) => val === 'Sim';
const parseIntSafe = (val: string) => {
  if (!val || val === 'N/A' || val === '') return 0;
  const parsed = parseInt(val, 10);
  return isNaN(parsed) ? 0 : parsed;
};

async function main() {
  const results: any[] = [];
  const csvPath = path.resolve(__dirname, '../censo.csv');

  if (!fs.existsSync(csvPath)) {
      console.error(`CSV file not found at ${csvPath}`);
      return;
  }

  fs.createReadStream(csvPath)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', async () => {
      console.log(`CSV Parsed. Found ${results.length} rows. Starting seeding...`);

      for (const row of results) {
        // Create or update School
        const inep = row['INEP'];
        if (!inep) continue;

        const schoolData = {
          inep,
          name: row['Nome da Escola'] || 'Unknown',
          neighborhood: row['Bairro'],
          totalClassrooms: parseIntSafe(row['Total de Salas']),
          totalCapacity: parseIntSafe(row['Capacidade Total de Alunos']),
          hasEarlyYears: parseBoolean(row['Dados Gerais e Modalidades - Anos Iniciais']),
          hasFinalYears: parseBoolean(row['Dados Gerais e Modalidades - Anos Finais']),
          hasEJA: parseBoolean(row['Dados Gerais e Modalidades - EJA']),
          hasIntegral: parseBoolean(row['Dados Gerais e Modalidades - Integral']),
          hasInfant: parseBoolean(row['Dados Gerais e Modalidades - Infantil']),
        };

        const school = await prisma.school.upsert({
          where: { inep },
          update: schoolData,
          create: schoolData,
        });

        // Create Classroom
        const classroomName = row['Nome da Sala'];
        if (classroomName) {
           const classroomData = {
              name: classroomName,
              schoolId: school.id,
              capacity: parseIntSafe(row['Capacidade da Sala']),
              currentOccupation: row['Tipo de Ocupação (Atual)'],
              seriesMorning: row['Série (Manhã)'],
              studentsMorning: parseIntSafe(row['Alunos (Manhã)']),
              seriesAfternoon: row['Série (Tarde)'],
              studentsAfternoon: parseIntSafe(row['Alunos (Tarde)']),
              seriesNight: row['Série (Noite)'],
              studentsNight: parseIntSafe(row['Alunos (Noite)']),
              seriesIntegral: row['Série (Integral)'],
              studentsIntegral: parseIntSafe(row['Alunos (Integral)']),
              occupation2026: row['Tipo de Ocupação (2026)'],
              projSeriesMorning: row['Projeção Série 2026 (Manhã)'],
              projSeriesAfternoon: row['Projeção Série 2026 (Tarde)'],
              projSeriesNight: row['Projeção Série 2026 (Noite)'],
              projSeriesIntegral: row['Projeção Série 2026 (Integral)'],
              isAccessible: parseBoolean(row['Sala Adaptada']),
              hasTV: parseBoolean(row['Tem TV']),
              hasInternet: parseBoolean(row['Tem Internet']),
              hasAC: parseBoolean(row['Tem Ar Cond.']),
              hasCeiling: parseBoolean(row['Tem Forro']),
              hasBathroom: parseBoolean(row['Tem Banheiro']),
              chairs: parseIntSafe(row['Infraestrutura - Nº de Cadeiras']),
          };

          const existingClassroom = await prisma.classroom.findFirst({
            where: {
                name: classroomName,
                schoolId: school.id
            }
          });

          if (existingClassroom) {
            await prisma.classroom.update({
                where: { id: existingClassroom.id },
                data: classroomData
            });
          } else {
            await prisma.classroom.create({
                data: classroomData
            });
          }
        }
      }
      console.log('Seeding finished.');
    });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
