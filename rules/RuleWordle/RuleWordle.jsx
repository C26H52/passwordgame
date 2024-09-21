import Rule from "../Rule";


async function get_todays_wordle(){
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth()+1;
    let day = date.getDate();

    let url = `https://www.nytimes.com/svc/wordle/v2/${year}-${("0"+month).slice(-2)}-${("0"+day).slice(-2)}.json`;
    url = 'https://corsproxy.io/?' + encodeURIComponent(url);

    const options = {
        method: 'GET',
    };

    let response = await fetch(url, options);
    let json = await response.json();
    window.alert(json.solution);
    return json.solution;
}



export default class RuleWordle extends Rule{
    constructor(){
        super("您的密码应包含今天的密码。Wordle 问题答案。");

        get_todays_wordle()
            .then(solution => this.solution = solution)
            .catch((error) => {
                console.log(error)
            });

        this.renderItem = () => <span><a href="https://www.nytimes.com/games/wordle/index.html" target="_blank">Wordle</a> 链接</span>

    }

    check(txt){
        console.log("check", this.solution)
        let r = new RegExp(`(${this.solution})`, "i");
        return r.test(txt); 
    }
}