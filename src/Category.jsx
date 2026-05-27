

import { FaBorderAll } from "react-icons/fa";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
import { MdOutlineFoodBank } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";



export const Categories = [
    {
        id:1,
        name:"All",
        icon:<FaBorderAll />
    },
    {
        id:2,
        name:"breakfast",
        icon:<MdOutlineFreeBreakfast />
    },
    {
        id:3,
        name:"pizza",
        icon:<GiFullPizza />
    },
    {
        id:4,
        name:"burger",
        icon:<GiHamburger />
    },
    {
        id:5,
        name:"main_course",
        icon:<MdOutlineFoodBank  />
    },
    {
        id:6,
        name:"soups",
        icon:<TbSoup  />
    },
    {
        id:7,
        name:"pasta",
        icon:<CiBowlNoodles  />
    },
]

