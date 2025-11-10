import React,{use} from 'react';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const MarksChart = ({marksPromise}) => {
    const marksDataRes = use(marksPromise);
    const marksData = marksDataRes.data;

    // Data processing
    const marksChartData = marksData.map(studentData =>{
        const student = {
            id:studentData.id,
            name: studentData.name,
            physics: studentData.marks.physics,
            chemistry: studentData.marks.chemistry,
            math: studentData.marks.math,
        }
        const avg= (student.physics + student.chemistry + student.math)/3;
        student.avg = avg;
        return student;
    });

    console.log(marksChartData);

    return (
        <div style={{ width: "100%", height: 400, marginTop:100}}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={marksChartData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Bar dataKey="physics" fill="blue" />
                    <Bar dataKey="avg" fill="yellow" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default MarksChart;
