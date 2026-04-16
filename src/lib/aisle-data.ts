export interface AisleCategory {
  en: string
  zh: string
}

export const AISLE_DATA: Record<string, AisleCategory[]> = {
  A1: [
    { en: 'Cereal', zh: '早餐麦片' },
    { en: 'Oats', zh: '燕麦' },
    { en: 'Jam', zh: '果酱' },
    { en: 'Peanut Butter', zh: '花生酱' },
    { en: 'Honey', zh: '蜂蜜' },
  ],
  A2: [
    { en: 'Tea', zh: '茶' },
    { en: 'Tapioca', zh: '西米' },
    { en: 'Instant Drink', zh: '速溶饮料' },
    { en: 'Coffee', zh: '咖啡' },
  ],
  A3: [
    { en: 'Philippine Cracker', zh: '菲律宾饼干' },
    { en: 'Philippine Snack', zh: '菲律宾零食' },
    { en: 'Shredded Dried Meat', zh: '肉松' },
    { en: 'Pork/Beef Jerky', zh: '猪/牛肉干' },
  ],
  A4: [
    { en: 'Popcorn', zh: '爆米花' },
    { en: 'Egg Roll', zh: '蛋卷' },
    { en: 'Cookies', zh: '曲奇' },
    { en: 'Biscuits', zh: '饼干' },
  ],
  A5: [
    { en: 'Roasted Seaweed', zh: '零食海苔' },
    { en: 'Korean Snacks', zh: '韩式零食' },
    { en: 'Chinese Snack', zh: '中式零食' },
    { en: 'Japanese Snacks', zh: '日式零食' },
    { en: 'Indian Snacks', zh: '印度零食' },
  ],
  A6: [
    { en: 'Jelly', zh: '果冻' },
    { en: 'Candy', zh: '糖果' },
  ],
  A7: [
    { en: 'Cooking Oil', zh: '食用油' },
    { en: 'Vinegar', zh: '醋' },
    { en: 'Salt', zh: '盐' },
  ],
  A8: [{ en: 'Household Supplies', zh: '日用品' }],
  A9: [
    { en: 'Household Hardware', zh: '日用五金' },
    { en: 'Kitchenware', zh: '厨具' },
  ],
  A10: [
    { en: 'Household Hardware', zh: '日用五金' },
    { en: 'Kitchenware', zh: '厨具' },
  ],
  A11: [{ en: 'Rice', zh: '米' }],
  A12: [],
  B1: [
    { en: 'Nuts', zh: '坚果' },
    { en: 'Dates', zh: '蜜枣' },
    { en: 'Dried Fruits', zh: '果乾' },
  ],
  B2: [
    { en: 'Pasta', zh: '意大利面' },
    { en: 'Mayonnaise', zh: '美乃滋' },
    { en: 'Canned Tomato', zh: '罐头番茄' },
    { en: 'Ketchup', zh: '番茄酱' },
    { en: 'Olives', zh: '橄榄' },
    { en: 'Pickle', zh: '腌制蔬菜' },
    { en: 'Soup/Soup Mix', zh: '汤/汤包' },
  ],
  B3: [
    { en: 'Vietnamese Sauce', zh: '越南酱料' },
    { en: 'Philippine Sauce', zh: '菲律宾酱料' },
    { en: 'Fish Sauce', zh: '鱼露' },
    { en: 'Philippine Noodles', zh: '菲律宾面类' },
  ],
  B4: [
    { en: 'Soy Sauce', zh: '酱油' },
    { en: 'Japanese Sauce', zh: '日式酱料' },
    { en: 'Oyster Sauce', zh: '蚝油' },
    { en: 'Korean Sauce', zh: '韩式酱料' },
    { en: 'Cooking Wine', zh: '料酒' },
    { en: 'Sushi Nori', zh: '寿司紫菜' },
    { en: 'Preserved Bean Curd', zh: '腐乳' },
    { en: 'Sesame/Sesame oil', zh: '芝麻/麻油' },
  ],
  B5: [
    { en: 'Hotpot Soup Base', zh: '火锅底料' },
    { en: 'Dry Noodles', zh: '面' },
    { en: 'Chinese Pickle', zh: '酱菜' },
    { en: 'Rice Sticks', zh: '河粉' },
    { en: 'Dry Mushroom', zh: '香菇' },
    { en: 'Rice Paper', zh: '米纸' },
    { en: 'Chinese Spices/Herbs', zh: '中式调味' },
  ],
  B6: [{ en: 'Instant Noodles', zh: '方便面' }],
  B7: [
    { en: 'Condensed Milk', zh: '炼奶' },
    { en: 'Coconut Milk/Oil', zh: '椰奶/椰油' },
    { en: 'Canned Fruits', zh: '水果罐头' },
    { en: 'Canned Corn/Mushroom', zh: '罐头玉米/菇类' },
  ],
  B8: [
    { en: 'African Foods', zh: '非洲食品' },
    { en: 'Latino Foods', zh: '南美食品' },
    { en: 'Spices', zh: '调味品' },
    { en: 'Caribbean Sauce', zh: '加勒比酱料' },
  ],
  B9: [
    { en: 'Indian Sauce', zh: '印度酱料' },
    { en: 'Indian Spice', zh: '印度调味品' },
    { en: 'Mideast Foods', zh: '中东食品' },
  ],
  B10: [
    { en: 'Canned Bean', zh: '豆类罐头' },
    { en: 'Dried Bean', zh: '包装豆类' },
    { en: 'Canned Fish', zh: '鱼类罐头' },
    { en: 'Raw Peanut', zh: '花生' },
    { en: 'Canned Meat', zh: '肉类罐头' },
  ],
  B11: [
    { en: 'Yeast', zh: '酵母' },
    { en: 'Artificial Flavour', zh: '香精' },
    { en: 'Bread Crumbs', zh: '面包糠' },
    { en: 'Rice Flour', zh: '米粉' },
    { en: 'Flour', zh: '面粉' },
  ],
  B12: [],
}

export const AISLE_CODES = Object.keys(AISLE_DATA)

export function getAisleLabel(code: string): string {
  const categories = AISLE_DATA[code]
  if (!categories || categories.length === 0) return code
  return categories.map((c) => c.zh).join('、')
}

export function buildAisleContext(): string {
  return Object.entries(AISLE_DATA)
    .filter(([, cats]) => cats.length > 0)
    .map(
      ([code, cats]) =>
        `${code}: ${cats.map((c) => `${c.zh}/${c.en}`).join(', ')}`,
    )
    .join('\n')
}
