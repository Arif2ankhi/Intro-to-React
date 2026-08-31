import SportCard from "./SportCard"
import type { SportType } from "./types"

const sports :SportType []  = [
{name: 'Football', players: 11},
{name: 'Cricket', players: 9},
{name: 'Chese', players: 2}

]


export default function Sports(){
    return (
        <div>
            {
                sports.map(sport => <SportCard sport = {sport}></SportCard>)
            }
        </div>
    )
}