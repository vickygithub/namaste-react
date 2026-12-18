import {useEffect, useState} from "react";
import {useParams} from 'react-router-dom';
//custom hook
const useRestaurantMenu = () => {
    const {resId} = useParams();
    const [resInfo, serResInfo] = useState({});
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = () => {
        serResInfo({
            title: "Restaurant Menu",
            subTitle: "Menu for restaurant " + resId + " will be shown here."
        });
    }
    debugger
    return resInfo;
}

export default useRestaurantMenu;