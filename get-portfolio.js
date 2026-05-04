// paste this into the console in the Portfolio -> Positions screen of interactive brokers

let list = document.querySelector("#cp-ptf-positions-table0").getElementsByTagName("tbody")

let output = []

for (const share of Array.from(list)) {
    let ticker = share.getElementsByTagName('td')[1].innerText;
    let numOfShares = share.getElementsByTagName('td')[2].innerText;
    let last = share.getElementsByTagName('td')[3].innerText;
    let changePercentage = share.getElementsByTagName('td')[4].innerText;
    let costBasis = share.getElementsByTagName('td')[4].innerText;
    let marketValue = share.getElementsByTagName('td')[5].innerText;
    let avgPrice = share.getElementsByTagName('td')[6].innerText;
    let dailyPL = share.getElementsByTagName('td')[7].innerText;
    let unrealizedPL = share.getElementsByTagName('td')[8].innerText;
    output.push({ticker, numOfShares, last, changePercentage, costBasis, marketValue, avgPrice, dailyPL, unrealizedPL})
}

console.log(output)

