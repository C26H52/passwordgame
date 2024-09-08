import Rule from "../Rule";




export default class RuleChemicalElements extends Rule{
    constructor(){
        super("您的密码必须包含给定原子序数的化学元素：");
        function getRandomElements(numElements, elements) {
            const randomElements = [];
            while (randomElements.length < numElements) {
                const randomIndex = Math.floor(Math.random() * elements.length);
                const randomElement = elements[randomIndex];
                if (!randomElements.includes(randomElement)) {
                    randomElements.push(randomElement);
                }
            }
            return randomElements;
        }
        const chemicalElements = ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Ni", "Co", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr", "Rb", "Sr", "Y", "Zr", "Nb", "Mo", "Tc", "Ru", "Rh", "Pd", "Ag", "Cd", "In", "Sn", "Sb", "Te", "I", "Xe", "Cs", "Ba", "La", "Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu", "Hf", "Ta", "W", "Re", "Os", "Ir", "Pt", "Au", "Hg", "Tl", "Pb", "Bi", "Th", "Pa", "U", "Np", "Pu", "Am", "Cm", "Bk", "Cf", "Es", "Fm", "Md", "No", "Lr", "Rf", "Db", "Sg", "Bh", "Hs", "Mt", "Ds", "Rg", "Cn", "Nh", "Fl", "Mc", "Lv", "Ts", "Og"];
        this.randomElements = getRandomElements(2, chemicalElements);
        this.renderItem = () => (
            <span>
            {this.randomElements.map((element) => (
                <span key={element}>{chemicalElements.indexOf(element) + 1} </span>
            ))}
            </span>
        );
    }

    check = (txt) => {
        let r = new RegExp(`^(?=.*${this.randomElements.join(")(?=.*")}).*$`);
        return r.test(txt);
    }
}