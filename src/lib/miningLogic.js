// src/lib/miningLogic.js
// FINAL CLEAN VERSION – No debug logs

export function calculateROI(params) {
  const {
    hardwareCost,
    hashRate,
    powerConsumption,
    electricityCost,
    dailyReward,
    numGpus = '1',
    poolFee = '0',
    monthlyMaintenance = '0',
    networkHashRate = '',
    blockTime = '',
    blockReward = '',
    coinPrice = ''
  } = params;

  const hwCostPerGpu = parseFloat(hardwareCost) || 0;
  const hashRatePerGpu = parseFloat(hashRate) || 0;
  const powerPerGpu = parseFloat(powerConsumption) || 0;
  const elecCost = parseFloat(electricityCost) || 0;
  let manualRewardPerGpu = parseFloat(dailyReward) || 0;
  const gpus = Math.max(parseFloat(numGpus) || 1, 1);
  const fee = parseFloat(poolFee) || 0;
  const maintenanceMonthly = parseFloat(monthlyMaintenance) || 0;

  const netHash = parseFloat(networkHashRate);
  const bTime = parseFloat(blockTime);
  const bReward = parseFloat(blockReward);
  const cPrice = parseFloat(coinPrice);

  if (hwCostPerGpu <= 0 || hashRatePerGpu <= 0 || powerPerGpu < 0 || elecCost < 0) {
    return { error: 'Invalid core input values.' };
  }

  const effectiveHwCost = hwCostPerGpu * gpus;
  const effectiveHashRate = hashRatePerGpu * gpus;
  const effectivePower = powerPerGpu * gpus;

  let rewardPerRig = manualRewardPerGpu * gpus;
  let isAutoReward = false;
  let dailyCoins = 0;
  let userShare = 0;
  let dailyBlocks = 0;
  let rawDailyReward = 0;

  if (netHash > 0 && bTime > 0 && bReward > 0 && cPrice > 0) {
    dailyBlocks = 86400 / bTime;
    userShare = effectiveHashRate / netHash;
    dailyCoins = userShare * dailyBlocks * bReward;
    rawDailyReward = dailyCoins * cPrice;
    rewardPerRig = rawDailyReward;
    isAutoReward = true;
  }

  const dailyElectricityCost = (effectivePower * 24 * elecCost) / 1000;
  const dailyMaintenanceCost = maintenanceMonthly / 30;
  const dailyRewardAfterFee = rewardPerRig * (1 - fee / 100);
  const dailyProfit = dailyRewardAfterFee - dailyElectricityCost - dailyMaintenanceCost;

  const result = {
    dailyElectricityCost: dailyElectricityCost.toFixed(2),
    dailyMaintenanceCost: dailyMaintenanceCost.toFixed(2),
    dailyRewardAfterFee: dailyRewardAfterFee.toFixed(2),
    dailyProfit: dailyProfit.toFixed(2),
    totalHardwareCost: effectiveHwCost.toFixed(2),
    effectiveHashRate: effectiveHashRate.toFixed(2),
    totalPower: effectivePower.toFixed(0),
    numGpus: gpus,
    poolFee: fee.toFixed(2),
    monthlyMaintenance: maintenanceMonthly.toFixed(2),
    isAutoReward,
    ...(isAutoReward && {
      dailyCoins: dailyCoins.toFixed(8),
      userShare: userShare.toFixed(12),
      dailyBlocks: dailyBlocks.toFixed(2),
      rawDailyReward: rawDailyReward.toFixed(4),
      networkHashRate: netHash.toFixed(0),
      blockTime: bTime.toFixed(1),
      blockReward: bReward.toFixed(4),
      coinPrice: cPrice.toFixed(2)
    })
  };

  if (dailyProfit <= 0) {
    result.error = 'No payback possible as daily profit is not positive.';
  } else {
    const paybackDays = Math.round(effectiveHwCost / dailyProfit);
    const paybackMonths = (paybackDays / 30).toFixed(1);
    result.paybackDays = paybackDays;
    result.paybackMonths = paybackMonths;
  }

  return result;
}