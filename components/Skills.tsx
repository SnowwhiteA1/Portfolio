export default function Skills(){

const skills = [
"Python",
"JavaScript",
"React",
"Next.js",
"Node.js ",
"Flask",
"Firebase",
"Kotlin",
"Data Structures and Algorithms",
"Data Scaling and Analytics ",
"Machine Learning",
"IoT Development"
]

return(

<section id="skills" className="py-24 bg-black">

<h2 className="text-3xl font-bold text-center mb-12 text-white">
Tech Stack
</h2>

<div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">

{skills.map((skill)=>(
<div key={skill} className="bg-white shadow-md px-6 py-3 rounded-lg font-medium text-gray-800">
{skill}
</div>
))}

</div>

</section>

)
}