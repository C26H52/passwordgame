///pages/api/proxy.js
import axios from 'axios';
export default async function handler(reg, res){
    try {
        const response = await axios.get('https://api.bilibili.com/x/web-interface/view', {
            params: {
                bvid: 'BV1xw2EY7EFU'
            }
    });
    res.status(200).json(response.data);
    } catch(error){
        res.status(error.response?.status || 500).json({ message: error.message });
    }
}