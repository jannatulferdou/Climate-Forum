import React from 'react';
import Banner from '../Pages/Home/Banner';
import Posts from '../Pages/Posts/Posts';
import Announcements from '../Pages/Announcements/Announcements';

const HomeLayOuts = () => {
    return (
        <div>
            <Banner></Banner>
            <Posts></Posts>
            <Announcements></Announcements>
        </div>
    );
};

export default HomeLayOuts;