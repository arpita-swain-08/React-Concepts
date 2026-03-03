import { Fragment } from "react"





const Listandkeys = () => {
    let arr = ['Sundari', 'Sheela', 'Maala', 'Leela']
    return (
        <div>
            {
                // arr.map((ele,index)=>{
                //     return(
                //         <> 
                //! empty fragments cant accept any attributes     like css and class name or id etc
                //         <h1 key={index}>{ele}</h1>
                            
                //         </>
                //     )
                // })


                arr.map((ele, index) => {
                    return (
                        <Fragment key={index}>
                            <h1>{ele}</h1>
                            <p>11</p>
                            <hr />
                        </Fragment>

                        //! if there are any same level elements and we want to wrap each elements separately then use react Fragments
                    )
                })
            }
        </div>
    )
}

export default Listandkeys