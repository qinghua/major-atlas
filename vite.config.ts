import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2018',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-charts': ['recharts'],
          'vendor-icons': ['lucide-react'],
          'data-unis': [
            './src/data/universities.ts',
            './src/data/universitiesExtra.ts',
            './src/data/uniPerspectivesPart1.ts',
            './src/data/uniPerspectivesPart2.ts',
            './src/data/uniPerspectivesPart3.ts',
            './src/data/uniAdmissionProfiles.ts',
          ],
          'data-majors': [
            './src/data/majors.ts',
            './src/data/majorsExtraPart1.ts',
            './src/data/majorsExtraPart2.ts',
            './src/data/majorPerspectivesPart1.ts',
            './src/data/majorPerspectivesPart2.ts',
            './src/data/majorRealityCheckPart1.ts',
            './src/data/majorRealityCheckPart2.ts',
            './src/data/majorMarketStatsPart1.ts',
            './src/data/majorMarketStatsPart2.ts',
          ],
          'data-careers': [
            './src/data/careers.ts',
            './src/data/careersExtra.ts',
            './src/data/careerPerspectivesPart1.ts',
            './src/data/careerPerspectivesPart2.ts',
            './src/data/careerMarketStatsPart1.ts',
            './src/data/careerMarketStatsPart2.ts',
            './src/data/careerSalaryCalibrated.ts',
          ],
          'data-companies': [
            './src/data/companies.ts',
            './src/data/companiesExtra.ts',
            './src/data/companyProfiles.ts',
            './src/data/companyProfilesPart1.ts',
            './src/data/companyProfilesPart2.ts',
          ],
          'data-career-lab': [
            './src/data/careerCapitalMajors.ts',
            './src/data/careerCapitalCareers.ts',
            './src/data/cheapTestsMajors.ts',
            './src/data/cheapTestsCareers.ts',
          ],
          'data-provinces': [
            './src/data/beijingGaokaoData.ts',
            './src/data/beijing2026Cutoffs.ts',
            './src/data/beijing2026CutoffsExtra1.ts',
            './src/data/beijing2026CutoffsExtra2.ts',
            './src/data/beijing2025Cutoffs.ts',
            './src/data/beijing2025CutoffsExtra1.ts',
            './src/data/beijing2025CutoffsExtra2.ts',
            './src/data/universityAdmissionPortals.ts',
            './src/data/fujianGaokaoData.ts',
            './src/data/gradeStages.ts',
            './src/data/provinceProfiles.ts',
            './src/data/provinceVerifiedTier1.ts',
            './src/data/provinceDeepGuides.ts',
            './src/data/provinceDeepGuidesPart1.ts',
            './src/data/provinceDeepGuidesPart2.ts',
          ],
        },
      },
    },
  },
});
