const Cells = ({ row, fields }) => {
    return (
        <>
            {
                fields?.length > 0 ? fields?.map((field, ind) => {
                    if (field === "origin" || field === 'location') {
                        let value = row[field]["name"]
                        return <td key={ind}>{value}</td>
                    } else if (field === "image") {
                        return <td key={row[field]}><img key={row[field]} style={{ width: "45px", height: "50px" }} src={row[field]} alt="" ></img></td>
                    }
                    return <td key={ind}>{row[field]}</td>
                }) : null
            }
        </>

    )
}
export default Cells;