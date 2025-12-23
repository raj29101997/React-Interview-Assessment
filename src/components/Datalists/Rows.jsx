import Cells from "./Cells";

const Rows = ({ data, fields }) => {
    return (
        <>
            {
                data?.length > 0 ? data?.map((row, ind) => {
                    return <tr key={row.name}>
                        <Cells row={row} fields={fields} />
                    </tr>
                }) : null
            }
        </>

    )
}
export default Rows;
