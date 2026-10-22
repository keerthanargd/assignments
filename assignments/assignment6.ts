function HikeCalculation() :void{
    interface employeeRating {
        "EmployeeName": string,
        "BaseSalary": number,
        "Experience": number,
        "YearEndRating": number,
    }

    let employeeinfo: employeeRating[] = [{
        "EmployeeName": "Alice Johnson",
        "BaseSalary": 75000,
        "Experience": 5.1,
        "YearEndRating": 4.2,

        
    },
    {
        "EmployeeName": "Bob Smith",
        "BaseSalary": 68000,
        "Experience": 3.2,
        "YearEndRating": 3.8,
    },
    {
        "EmployeeName": "Carol Davis",
        "BaseSalary": 82000,
        "Experience": 7.1,
        "YearEndRating": 4.5,
    },
    {
        "EmployeeName": "David Brown",
        "BaseSalary": 90000,
        "Experience": 10.2,
        "YearEndRating": 2.5,
    },
    {
        "EmployeeName": "Eva Green",
        "BaseSalary": 60000,
        "Experience": 2.4,
        "YearEndRating": 3.5,
    }];

    let FinalHike: Map<string, number> = new Map();
    let hikeOfEmployee: number = 0;
    let hikePercentage: number = 0;

    for (let info of employeeinfo) {
        if (info.YearEndRating >= 4.0) {
            //Hike = ( Base Salary * variable pay % ) + Bonus + Reward ;
            hikeOfEmployee = (info.BaseSalary * 15.0 / 100) + 1500;
            //Hike % = Hike / Base Salary .
            if(info.Experience>=5){
                hikeOfEmployee+=5000;
            }
            hikePercentage = hikeOfEmployee / info.BaseSalary*100;

        }
        else if (info.YearEndRating >= 3 && info.YearEndRating < 4) {
            hikeOfEmployee = (info.BaseSalary * 10.0 / 100) + 1200;
            if(info.Experience>=5){
                hikeOfEmployee+=5000;
            }
            hikePercentage = hikeOfEmployee / info.BaseSalary*100;
        }
        else if (info.YearEndRating < 3.0) {
            hikeOfEmployee = (info.BaseSalary * 3.0 / 100) + 300 ;
            if(info.Experience>=5){
                hikeOfEmployee+=5000;
            }
            hikePercentage = hikeOfEmployee / info.BaseSalary*100;

        }
        FinalHike.set(info.EmployeeName, hikePercentage)

    }
    console.log(FinalHike);
}
HikeCalculation();
