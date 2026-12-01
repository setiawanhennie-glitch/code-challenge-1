   import { dummyData } from './dummyData';

   export async function catalogLoader() {
     return new Promise((resolve) => {
       setTimeout(() => resolve(dummyData), 300);
     });
   }