// Mock data inspired by Kaggle's "Sample - Superstore" dataset
// https://www.kaggle.com/datasets/vivek468/superstore-dataset-final

export type SaleRecord = {
  month: string;
  sales: number;
  profit: number;
  quantity: number;
  category: string;
};

export type YearData = {
  year: number;
  monthly: SaleRecord[];
  totalSales: number;
  totalProfit: number;
  totalQuantity: number;
};

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export const salesData: YearData[] = [
  {
    year: 2022,
    totalSales: 733215,
    totalProfit: 93439,
    totalQuantity: 12476,
    monthly: [
      { month: "Jan", sales: 41200, profit: 5240, quantity: 812, category: "Technology" },
      { month: "Feb", sales: 38900, profit: 4820, quantity: 754, category: "Furniture" },
      { month: "Mar", sales: 55600, profit: 7012, quantity: 1023, category: "Office Supplies" },
      { month: "Apr", sales: 49800, profit: 6310, quantity: 901, category: "Technology" },
      { month: "May", sales: 57300, profit: 7240, quantity: 1088, category: "Office Supplies" },
      { month: "Jun", sales: 61400, profit: 7830, quantity: 1145, category: "Technology" },
      { month: "Jul", sales: 53200, profit: 6720, quantity: 987, category: "Furniture" },
      { month: "Aug", sales: 64800, profit: 8210, quantity: 1203, category: "Technology" },
      { month: "Sep", sales: 71200, profit: 9050, quantity: 1321, category: "Office Supplies" },
      { month: "Oct", sales: 68500, profit: 8690, quantity: 1278, category: "Technology" },
      { month: "Nov", sales: 84700, profit: 10780, quantity: 1567, category: "Office Supplies" },
      { month: "Dec", sales: 86615, profit: 11537, quantity: 1397, category: "Technology" },
    ],
  },
  {
    year: 2023,
    totalSales: 889450,
    totalProfit: 118623,
    totalQuantity: 15234,
    monthly: [
      { month: "Jan", sales: 52300, profit: 6720, quantity: 987, category: "Technology" },
      { month: "Feb", sales: 47800, profit: 5940, quantity: 891, category: "Furniture" },
      { month: "Mar", sales: 63400, profit: 8110, quantity: 1198, category: "Office Supplies" },
      { month: "Apr", sales: 59200, profit: 7530, quantity: 1089, category: "Technology" },
      { month: "May", sales: 71500, profit: 9120, quantity: 1334, category: "Office Supplies" },
      { month: "Jun", sales: 78900, profit: 10050, quantity: 1423, category: "Technology" },
      { month: "Jul", sales: 65400, profit: 8210, quantity: 1205, category: "Furniture" },
      { month: "Aug", sales: 82100, profit: 10490, quantity: 1512, category: "Technology" },
      { month: "Sep", sales: 89300, profit: 11380, quantity: 1645, category: "Office Supplies" },
      { month: "Oct", sales: 85600, profit: 10920, quantity: 1578, category: "Technology" },
      { month: "Nov", sales: 104500, profit: 13340, quantity: 1923, category: "Office Supplies" },
      { month: "Dec", sales: 99450, profit: 12803, quantity: 1449, category: "Technology" },
    ],
  },
  {
    year: 2024,
    totalSales: 1043820,
    totalProfit: 142156,
    totalQuantity: 18671,
    monthly: [
      { month: "Jan", sales: 63400, profit: 8120, quantity: 1198, category: "Technology" },
      { month: "Feb", sales: 58200, profit: 7340, quantity: 1087, category: "Furniture" },
      { month: "Mar", sales: 76800, profit: 9870, quantity: 1423, category: "Office Supplies" },
      { month: "Apr", sales: 71500, profit: 9020, quantity: 1334, category: "Technology" },
      { month: "May", sales: 87300, profit: 11230, quantity: 1623, category: "Office Supplies" },
      { month: "Jun", sales: 95400, profit: 12280, quantity: 1756, category: "Technology" },
      { month: "Jul", sales: 79200, profit: 10120, quantity: 1465, category: "Furniture" },
      { month: "Aug", sales: 98700, profit: 12670, quantity: 1812, category: "Technology" },
      { month: "Sep", sales: 108400, profit: 13950, quantity: 1989, category: "Office Supplies" },
      { month: "Oct", sales: 103200, profit: 13270, quantity: 1901, category: "Technology" },
      { month: "Nov", sales: 124500, profit: 16030, quantity: 2287, category: "Office Supplies" },
      { month: "Dec", sales: 77220, profit: 8252, quantity: 796, category: "Technology" },
    ],
  },
];

export function getYearData(year: number): YearData | undefined {
  return salesData.find((d) => d.year === year);
}

export function getFilteredMonthly(year: number, threshold: number): SaleRecord[] {
  const data = getYearData(year);
  if (!data) return [];
  return data.monthly.filter((m) => m.sales >= threshold);
}

export const AVAILABLE_YEARS = [2022, 2023, 2024] as const;
