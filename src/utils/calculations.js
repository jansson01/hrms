export const calculateNetSalary = (basic, allowanceRate = 0.08, deductionRate = 0.05) => {
  const allowance = Number(basic || 0) * allowanceRate
  const deduction = Number(basic || 0) * deductionRate
  return { basic: Number(basic || 0), allowance, deduction, net: Number(basic || 0) + allowance - deduction }
}
export const countBy = (items, key, value) => items.filter(item => item[key] === value).length
