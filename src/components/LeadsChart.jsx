import {Bar} from "react-chartjs-2"
import {Chart,CategoryScale,LinearScale,BarElement,Title,Tooltip,Legend} from "chart.js"
Chart.register(CategoryScale,LinearScale,BarElement,Title,Tooltip,Legend)
const LeadsChart = () => {
    
    const data = {
        labels:["New","Contacted","Qualified","Referred","Closed"],
        datasets:[{
            label:"Leads",
            data:[5,7,9,8,9],
            backgroundColor:"#e4c9f1ff"
        }]
    }

    const options = {
        responsive:true,
        plugins:{
            legend:{position:"bottom"},
            title:{display:true,text:"Leads By Status"}
        }

    }

    return(
        <>
        <div>
            <Bar data={data} options={options}/>
        </div>
        </>
    )

}

export default LeadsChart;