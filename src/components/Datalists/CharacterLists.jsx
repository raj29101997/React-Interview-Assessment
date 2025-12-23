import axios from "axios"
import Columns from "./Columns"
import Rows from "./Rows";
import { useState, useEffect } from "react"

const CharacterLists = () => {

    const columns = ["Name", "Status", "Species", "Gender", "Origin", "Location", "Image", "Episode"]
    const fields = ["name", "status", "species", "gender", "origin", "location", "image"]

    const [data, setData] = useState([])
    const [filter, setFilter] = useState([])

    useEffect(() => {
        axios.get("https://rickandmortyapi.com/api/character").then((apiResult) => {
            setData(apiResult.data.results)
            setFilter(apiResult.data.results)
        }).catch((error) => {
            setData([])
            setFilter([])
        })
    }, [])


    const filterHandler = (e) => {
        const { value } = e.target
        if (value) {
            const inputValue = value.toLowerCase()
            const filterResult = data.filter((ele) => ele.name.toLowerCase().includes(inputValue))
            setData(filterResult)
        } else {
            setData(filter)
        }
    }

    return (
        <>
            <input type="text" placeholder="Search" onChange={filterHandler} />
            <table>
                <Columns columns={columns} />
                <tbody>
                    <Rows data={data} fields={fields} />
                </tbody>
            </table>
        </>
    )

}
export default CharacterLists;