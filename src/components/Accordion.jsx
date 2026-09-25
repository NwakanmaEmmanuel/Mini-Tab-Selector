import '../App.css'
import AccordionItems from './AccordionItems'
import { useState } from "react";


function Accordion( {data} ) {

        const [curOpen, setCurOpen] = useState(null)

    return(
        <div className="accordion">
            {data.map((el, i) => (
                <AccordionItems curOpen={curOpen} onOpen={setCurOpen}  title={el.title} num={i}  key={el.title}>
                    {el.text}
                </AccordionItems>
                
            ))}
            <AccordionItems curOpen={curOpen} onOpen={setCurOpen}  title='Test 1' num={22}  key="test 1">
                <p>Allows React developers to:</p>
                    <ul>
                        <li>Break up UI into components</li>
                        <li>Make components reusuable</li>
                        <li>Place state efficiently</li>
                    </ul>                
        </AccordionItems>
        </div>
    )


}export default Accordion
