import { useState } from "react";
import React from "react";
import './LightDarkMode.css'
import {SubscriptionCard} from './SubscriptionCard.js'

export function Main() {
    const [state, setState] = React.useState({ mode: 'light', imgPath: './sun.png' });


    function func(event) {
        let modeValue = (state.mode == 'light' ? 'dark' : 'light');
        let imgValue = (state.mode == 'light' ? './moon.png' : './sun.png');
        setState({ mode: modeValue, imgPath: imgValue });
        document.querySelector('*').className = modeValue;
    }

    return (
        <div className={state.mode}>
            <button onClick={func}><img src={state.imgPath}></img></button>
            <div>
                <SubscriptionCard name='Basic' price='2.99' color='Green'></SubscriptionCard>
                <SubscriptionCard name='Standard' price='5.99' color='Blue'></SubscriptionCard>
                <SubscriptionCard name='Premium' price='5.99' color='DarkBlue'></SubscriptionCard>
                </div>
        </div>
    );
}