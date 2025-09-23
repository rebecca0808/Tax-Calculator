import Table from "../tax-rate-table";
import Result from "../result-form";

export default props => {
    return (
        <div className="grid grid-cols-2 gap-8 mb-12">
            <Table />
            <Result />
        </div>
          
    )
  
}