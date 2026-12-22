const express=require('express');
const app=express();
app.use (express.json());

let employees = [
    { id: 1, name: "Amit", dept:"IT" },
    { id: 2, name: "Rahul", dept:"CS"}
   
];
app.get('/employees', (req, res) => {
    res.json(employees);
});

app.post('/employees', (req, res) => {
    const newEmployee = {
        id: employees.length + 1,
        name: req.body.name,
        dept: req.body.dept,
        salary:req.body.salary
    };

    employees.push(newEmployee);

    res.status(201).json({
        message: "Employee added successfully",
        employees:newEmployee
    });
});

app.put('/employees/:id',(req,res)=>{
    const id = parseInt(req.params.id);

    const employee = employees.find(s => s.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    employee.name = req.body.name || employee.name;
    employee.dept = req.body.dept || employee.dept;

    res.json({
        message: "Employees updated successfully",
        employee: employees
    });
});

app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(s => s.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    employees = employees.filter(s => s.id !== id);

    res.json({
        message: "Employee deleted successfully",
        employees: employees
    });
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});
