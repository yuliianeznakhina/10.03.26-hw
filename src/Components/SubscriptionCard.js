import { useState } from "react";
import React from "react";
import './SubscriptionCard.css'

export function SubscriptionCard(props) {
   return (
      <div className='SubscriptionCard'>
         <h2 className={props.color}>{props.name}</h2>
         <h3>${props.price}</h3>
         <ul>
            <li className="check">Sample text</li>
            <li className="check">Sample text</li>
            <li className="check">Sample text</li>
            <li className="cross">Sample text</li>
         </ul>
         <h4 className={props.color}>Select package</h4>
      </div>
   );
}
