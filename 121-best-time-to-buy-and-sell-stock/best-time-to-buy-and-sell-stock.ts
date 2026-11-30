function maxProfit(prices: number[]): number {
    let buy = 0;
    let sell = 1;
    let result = 0;

    while (sell < prices.length) {
        const profit = prices[sell] - prices[buy];

        if (profit < 0) {
            buy = sell;
        } else if (profit > result) {
            result = profit;
        }

        sell++;
    }

    return result;
}