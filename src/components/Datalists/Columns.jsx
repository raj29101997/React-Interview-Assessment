const Columns = ({ columns }) => {
    return (
        <thead>
            <tr>
                {
                    columns?.length > 0 ? columns?.map((col, ind) => {
                        return <th key={col}>{col}</th>
                    }) : null
                }
            </tr>
        </thead>
    )
}
export default Columns;