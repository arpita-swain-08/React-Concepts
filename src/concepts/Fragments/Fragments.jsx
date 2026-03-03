import { Fragment } from "react"

const Fragments = () => {

    let arr = ['Sundari', 'Sheela', 'Maala', 'Leela']
    return (
        <>
            {/* <ul>
                {
                    arr.map(() => {
                        return (
                            <>
                                <li>{ele}</li>
                                <a href="">{ele}</a>
                            </>
                        )
                    })
                }
            </ul> */}

            <Fragment>
                <h1>hello</h1>
            </Fragment>
        </>
    )
}

export default Fragments