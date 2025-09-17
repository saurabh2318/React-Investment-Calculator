import{calculateInvestmentResults, formatter} from '../util/investment'

export default function Results({input}) {
    console.log(input);
    const resultsData = calculateInvestmentResults(input);
    const initialInvestment = resultsData[0].valueEndOfYear -resultsData[0].interest - resultsData[0].annualInvestment;
    console.log(resultsData);
    return <table id="result">
                <thead>
                    <tr>
                        <th>Years</th>
                        <th>Investment Value</th>
                        <th>Intrest (Yearly)</th>
                        <th>Total Intrest</th> 
                        <th>Invested Capital</th>
                    </tr>
                </thead>
                <tbody>
                    {resultsData.map((data) => 
                        {
                            const totalInterest = data.valueEndOfYear - data.annualInvestment * data.year - initialInvestment;
                            const investedCapital = data.valueEndOfYear - totalInterest;
                            return(
                                <tr key={data.year}>
                                    <td>{data.year}</td>
                                    <td>{formatter.format(data.valueEndOfYear)}</td>
                                    <td>{formatter.format(data.interest)}</td>
                                    <td>{formatter.format(totalInterest)}</td>
                                    <td>{formatter.format(investedCapital)}</td>
                                </tr>
                            )
                        }
                    )}
                </tbody>
            </table>
}