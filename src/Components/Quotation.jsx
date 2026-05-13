import { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Quotation = () => {
    const [data, setData] = useState({
      date : new Date().toLocaleDateString(),
      head : "InfoSai Softwares Inovative Technology For You",
      proposalFor : '',
      projectName : '',
      preparedBy : '',
      validFor : '',
      delivery : '',
    });

    const [tech, setTech] = useState({
        // ... your existing fields (proposalFor, etc.)
        techStack: [
        { layer: 'Frontend', technology: 'React.js' }, // Default row
      ],
    });

    const [quam, setQuam] = useState({
        // ... your existing fields (proposalFor, etc.)
        quamStack: [
        { Perticular: 'Frontend', Amount: 'React.js' }, // Default row
      ],
    });

    const [overview, setOverview] = useState("");
    const [modules, setModules] = useState([
      { title: "Module 1", subModules: [{ title: "", description: "" }] }
    ]);

    const addModule = () => {
      setModules([...modules, { title: "", subModules: [] }]);
    };

    const addSubModule = (moduleIndex) => {
      const newModules = [...modules];
      newModules[moduleIndex].subModules.push({ title: "", description: "" });
      setModules(newModules);
    };

    const handleModuleChange = (index, value) => {
      const newModules = [...modules];
      newModules[index].title = value;
      setModules(newModules);
    };

    const handleSubModuleChange = (modIndex, subIndex, field, value) => {
      const newModules = [...modules];
      newModules[modIndex].subModules[subIndex][field] = value;
      setModules(newModules);
    };

    const handleChange = (e) => {
      setData({ ...data, [e.target.name]: e.target.value });
    };


    const handleTechChange = (index, e) => {
      const updatedStack = [...tech.techStack];
      updatedStack[index][e.target.name] = e.target.value;
      setTech({ ...tech, techStack: updatedStack });
    };

    const handleComChange = (index, e) => {
      const updatedQuamStack = [...quam.quamStack];
      updatedQuamStack[index][e.target.name] = e.target.value;
      setQuam({ ...quam, quamStack: updatedQuamStack });
    };

    const addTechRow = () => {
      setTech({
         ...tech,
          techStack: [...tech.techStack, { layer: '', technology: '' }]
      });
    };

    // Comartial Quatation

    const addQuamRow = () => {
      setQuam({ // Fixed: Use setQuam
        ...quam,
        quamStack: [...quam.quamStack, { Perticular: '', Amount: '' }]
      });
    };

    
    

    //First Page
    const generatePDF = () => {
    const doc =  new jsPDF;

    // Header
    doc.setFillColor(26, 54, 93);
    doc.roundedRect(9, 9, 190, 20, 3, 3, 'F');
    doc.setTextColor(255, 255, 255); // White text 
    doc.setFontSize(28);
    doc.setFont("helvetica", "bold");
    doc.text("InfoSai Softwares", 100, 20, { align: "center" }); 
    // Add Tagline
    doc.setFontSize(12);
    doc.text("Innovative Technology For You", 100, 24, { align: "center" });


    
    // Table
    autoTable(doc, {
      startY: 40,
      theme : 'grid',
      styles : {
        fontSize: 10,
        cellPadding: 4,
        valign : 'middle',
        lineColor : [226, 232, 240]
      },
      columnStyles: {
      0: { 
        fillColor: [248, 250, 252], // Very light gray background for labels
        textColor: [26, 54, 93],    // Blue text for labels 
        fontStyle: 'bold', 
        cellWidth: 50 
      },
      1: { 
        textColor: [0, 0, 0], 
        cellWidth: 'auto' 
      },
    },
     body : [
      ["Proposal For: ", {content: data.proposalFor, styles : {fontStyle: 'bold', fontSize: 13, textColor:[26,54,93]}}],
      ["Project:", data.projectName],
      ["Prepared By:", data.preparedBy],
      ["Valid For:", `${data.validFor} `], //Days from Date of Submission
      ["Delivery:", `~${data.delivery} `] //Days (Dev 15 + Testing 3 + Deployment 2)
     ]
    });

    // 3. About Section with Text Wrapping
    const finalY = doc.lastAutoTable.finalY + 15;
    doc.setTextColor(26, 54, 93);
    doc.setFontSize(14);
    doc.text("About InfoSai Softwares", 14, finalY);

    doc.setDrawColor(180, 180, 180); // Same blue color as header
    doc.setLineWidth(0.5);        // Thickness of the line
    doc.line(14, finalY + 2, 80, finalY + 2); // (startX, startY, endX, endY)

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    
    // Using splitTextToSize to wrap long paragraphs
    const description = `INFOSAI SOFTWARES was established in Nagpur, India and commenced operations in June 2013. The company specialises in delivering robust software solutions across Dental, Doctor Services, Dairy, Co-operative Society Management, Solar Industry ERP, School Management, HR & Payroll, and eCommerce platforms. With a dedicated team of 30+ experts and clients across US, UK, UAE and Europe, InfoSai is a trusted technology partner for businesses of all sizes.`;
    
    const splitDescription = doc.splitTextToSize(description, 180);
    doc.text(splitDescription, 14, finalY + 8);

    // 4. Bullet Points
    let bulletY = finalY + 35;
    const bullets = [
      "Single point of contact for all your technology needs",
      "Dedicated team of 30+ domain experts",
      "Commitment to quality and client value",
      "Competitive pricing with continuous technology upgrades",
      "24/7 support service throughout the engagement"
    ];

    bullets.forEach(point => {
      doc.text(`• ${point}`, 14, bulletY);
      bulletY += 7;
    });

   
    //Overview Page
   // --- Project Overview Page ---
    doc.addPage();
    let yPos = 10;

    // Page Title Bar
    doc.setFillColor(26, 54, 93);
    doc.roundedRect(10, yPos, 190, 10, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(17);
    doc.setFont("helvetica");
    doc.text(`PROJECT OVERVIEW — ${data.proposalFor.toUpperCase()}`, 105, yPos + 7, { align: "center" });

    yPos += 20;
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    const splitOverview = doc.splitTextToSize(overview, 180);
    doc.text(splitOverview, 14, yPos);
    yPos += (splitOverview.length * 5) + 10;

    // Loop through Modules
    modules.forEach((mod, modIdx) => {
    // Check for page overflow
    if (yPos > 270) { doc.addPage(); yPos = 20; }

    doc.setTextColor(26, 54, 93);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(`${mod.title}`, 14, yPos);
    yPos += 7;

    mod.subModules.forEach((sub, subIdx) => {
      if (yPos > 270) { doc.addPage(); yPos = 20; }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(26, 54, 93);
      doc.text(`${modIdx + 1}.${subIdx + 1} ${sub.title}`, 14, yPos);
    
        doc.setTextColor(0, 0, 0);
        doc.setFont("helvetica", "normal");
        const splitDesc = doc.splitTextToSize(sub.description, 175);
        doc.text(splitDesc, 14, yPos + 5);
        yPos += (splitDesc.length * 5) + 10;
      });
      yPos += 5;
    });

    //Tech Stack Page
    // 1. Move to a new page
    doc.addPage();

    // 2. Reset the Y-position to the top (e.g., 20)
    let nextY = 10;

    doc.setFillColor(26, 54, 93);
    doc.roundedRect(9, 9, 190, 10, 3, 3, 'F');
    doc.setTextColor(255, 255, 255); 
    doc.setFontSize(17);
    doc.setFont("helvetica", "bold");
    doc.text("TECNOLOGY STACK", 100, 17, { align: "center" }); 


    const tableBody = tech.techStack.map(item => [item.layer, item.technology])

    autoTable(doc, {
 
     startY: 23,
      theme : 'striped',
      head: [['Layer', 'Technology']],
      body : tableBody,
     headStyles: {
      fillColor: [26, 54, 93], // The dark blue from your image
      textColor: [255, 255, 255],
      fontSize: 12,
      fontStyle: 'bold',
      halign: 'left',
      },
      bodyStyles: {
        fontSize: 10,
        textColor: [0, 0, 0],
        lineColor: [220, 220, 220], // Light gray borders
        lineWidth: 0.1,
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245], // Very light gray for every second row
      },
      styles: {
       cellPadding: 3,
       valign: 'middle',
      },
      columnStyles: {
       0: { fontStyle: '', cellWidth: 60 }, // "Layer" column is bold
       1: { cellWidth: 'auto' },
      },
      });

      //Comortial Quatation
      let currentY = doc.lastAutoTable.finalY + 15;

      
      doc.setFillColor(26, 54, 93);
      doc.roundedRect(9, currentY, 190, 10, 3, 3, 'F');
      doc.setTextColor(255, 255, 255); 
      doc.setFontSize(14); // Smaller size to fit the bar
      doc.text("COMMERCIAL QUOTATION", 100, currentY + 7, { align: "center" }); 

      const quamBody = quam.quamStack.map(item => [item.Perticular, item.Amount])

    autoTable(doc, {
      startY: currentY + 12,
      theme : 'striped',
      head: [['Particular', 'Amount']],
      body :quamBody ,
     headStyles: {
      fillColor: [26, 54, 93], // The dark blue from your image
      textColor: [255, 255, 255],
      fontSize: 12,
      fontStyle: 'bold',
      halign: 'left',
      },
      bodyStyles: {
        fontSize: 10,
        textColor: [0, 0, 0],
        lineColor: [220, 220, 220], // Light gray borders
        lineWidth: 0.1,
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245], // Very light gray for every second row
      },
      styles: {
       cellPadding: 3,
       valign: 'middle',
      },
      columnStyles: {
       0: { fontStyle: '', cellWidth: 60 }, // "Layer" column is bold
       1: { cellWidth: 'auto' },
      },
    });

     // 1. Capture the position after the Commercial Table
    let termsY = doc.lastAutoTable.finalY + 15;

    // 2. Blue Header Bar for Payment Terms
    doc.setFillColor(26, 54, 93);
    doc.roundedRect(9, termsY, 190, 10, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("PAYMENT TERMS & CONDITIONS", 105, termsY + 7, { align: "center" });

    // 3. Terms List
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");

    let listY = termsY + 17;
    const terms = [
      "• 40% Advance on Proposal Signing",
      "• 30% After 30 days of project commencement",
      "• 30% On completion & handover",
      "• Payment to be made in favour of: INFOSAI SOFTWARE",
      `• This proposal is valid for ${data.validFor || '7'} days from the date of submission`,
      "• 24/7 support service included during the contract period",
      `• Complete delivery within approximately ${data.delivery || '80'} days`
    ];

    terms.forEach(term => {
      doc.text(term, 14, listY);
      listY += 7; // Spacing between lines
    });

    //Security and payment Page
    // Start after the Payment Terms or on a new page
    doc.addPage();
    currentY = 20;

// Heading
doc.setTextColor(26, 54, 93);
doc.setFontSize(14);
doc.setFont("helvetica", "bold");
doc.text("Data Security & Agreement", 14, currentY);

// Gray Underline
doc.setDrawColor(200, 200, 200);
doc.line(14, currentY + 2, 190, currentY + 2);

// Security Points
doc.setTextColor(0, 0, 0);
doc.setFontSize(11);
doc.setFont("helvetica", "normal");
const securityPoints = [
    "• Customer data will not be accessed or tampered with by any third party.",
    `• All data will be stored securely on a dedicated server provided to ${data.proposalFor}.`,
    "• Prescription and customer records will remain strictly confidential.",
];

securityPoints.forEach((point, i) => {
  doc.text(point, 14, currentY + 10 + (i * 7));
});

let bankY = currentY + 35;

// Blue Header Bar
doc.setFillColor(26, 54, 93);
doc.roundedRect(9, bankY, 190, 10, 2, 2, 'F');
doc.setTextColor(255, 255, 255);
doc.setFontSize(12);
doc.setFont("helvetica", "bold");
doc.text("BANK DETAILS", 105, bankY + 7, { align: "center" });

// Bank Table
autoTable(doc, {
  startY: bankY + 12,
  theme: 'grid',
  body: [
    ["Bank Name", "AXIS BANK"],
    ["Account No.", "919020029675541"],
    ["IFSC Code", "UTIB0003653"],
    ["Branch", "Ravi Nagar, Nagpur - 440010"]
  ],
  styles: { fontSize: 10, cellPadding: 3 },
  columnStyles: {
    0: { fontStyle: 'bold', fillColor: [248, 250, 252], cellWidth: 50 },
    1: { textColor: [0, 0, 0] }
  }
});

const pageHeight = doc.internal.pageSize.height;

// Footer Line
doc.setDrawColor(200, 200, 200);
doc.line(14, pageHeight - 25, 196, pageHeight - 25);

// Footer Content
doc.setFontSize(8);
doc.setTextColor(150, 150, 150);
const footerText = "InfoSai Softwares | Flat F1, 5th Floor, Saraswati Apartment, Reshimbagh, Nagpur - 440024";
const footerLink = "www.infosisoftware.com | info@infosisoftware.com | +91 9550430552";

doc.text(footerText, 105, pageHeight - 20, { align: "center" });
doc.text(footerLink, 105, pageHeight - 15, { align: "center" });


      doc.save(`${data.proposalFor}Quotation_Header.pdf`);
    };

  

 return (
  <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
    {/* 1. Header Section - No borders, just depth */}
    <header className="bg-linear-to-r from-blue-900 to-blue-700 text-white pt-16 pb-24 px-6 text-center shadow-2xl rounded-b-[50px]">
      <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2 uppercase">
        InfoSai <span className="text-blue-300">Softwares</span>
      </h1>
      <p className="text-blue-100 text-sm md:text-lg font-medium italic opacity-80">
        Innovative Technology For You
      </p>
    </header>

    {/* 2. Main Content Wrapper */}
    <main className="max-w-5xl mx-auto -mt-16 px-4 space-y-8">
      
      {/* Client Details Card */}
      <section className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 p-8 hover:shadow-2xl transition-shadow duration-300 border-none">
        <h2 className="text-blue-800 font-bold uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
          <span className="w-8 h-1 bg-blue-600 rounded-full"></span> Client Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="group">
            <label className="text-xs font-bold text-slate-400 ml-1 group-focus-within:text-blue-600 transition-colors">PROPOSAL FOR</label>
            <input type="text" name="proposalFor" value={data.proposalFor} onChange={handleChange} className="w-full mt-1 bg-slate-50 border-none rounded-xl p-4 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300" placeholder="Client Name" />
          </div>
          <div className="group">
            <label className="text-xs font-bold text-slate-400 ml-1 group-focus-within:text-blue-600 transition-colors">PROJECT NAME</label>
            <input type="text" name="projectName" value={data.projectName} onChange={handleChange} className="w-full mt-1 bg-slate-50 border-none rounded-xl p-4 focus:ring-4 focus:ring-blue-100 outline-none transition-all" placeholder="Project Title" />
          </div>
        </div>
      </section>

      {/* Scope of Work Section */}
      <section className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 p-8 space-y-8">
        <h2 className="text-blue-800 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
          <span className="w-8 h-1 bg-blue-600 rounded-full"></span> Project Scope & Modules
        </h2>
        
        <div className="group">
          <label className="text-xs font-bold text-slate-400 ml-1">GENERAL OVERVIEW</label>
          <textarea value={overview} onChange={(e) => setOverview(e.target.value)} rows="3" className="w-full mt-1 bg-slate-50 border-none rounded-xl p-4 focus:ring-4 focus:ring-blue-100 outline-none transition-all" placeholder="Describe the project ecosystem..." />
        </div>

        {/* Dynamic Modules */}
        {modules.map((mod, modIdx) => (
          <div key={modIdx} className="bg-blue-50/50 rounded-2xl p-6 border-none">
            <input 
              value={mod.title} 
              onChange={(e) => handleModuleChange(modIdx, e.target.value)}
              className="bg-transparent text-xl font-bold text-blue-900 outline-none w-full border-b-2 border-transparent focus:border-blue-300 mb-4"
              placeholder="Module Name (e.g. Admin Panel)"
            />
            
            {mod.subModules.map((sub, subIdx) => (
              <div key={subIdx} className="ml-6 mt-4 p-5 bg-white rounded-xl shadow-sm space-y-3">
                <input placeholder="Feature Heading" value={sub.title} onChange={(e) => handleSubModuleChange(modIdx, subIdx, 'title', e.target.value)} className="w-full font-semibold text-slate-700 outline-none border-none p-0" />
                <textarea placeholder="Feature details..." value={sub.description} onChange={(e) => handleSubModuleChange(modIdx, subIdx, 'description', e.target.value)} className="w-full text-sm text-slate-500 outline-none border-none p-0 resize-none" rows="2" />
              </div>
            ))}
            <button onClick={() => addSubModule(modIdx)} className="mt-4 text-sm font-bold text-blue-600 hover:text-blue-800">+ Add Sub-Module</button>
          </div>
        ))}
        <button onClick={addModule} className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold hover:bg-slate-50 hover:border-blue-300 hover:text-blue-400 transition-all">+ Add New Module</button>
      </section>

      {/* Tech Stack & Commercial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Tech Stack</h2>
          {tech.techStack.map((item, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input name="layer" value={item.layer} onChange={(e) => handleTechChange(index, e)} className="w-1/2 bg-slate-50 rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-blue-100" placeholder="Layer" />
              <input name="technology" value={item.technology} onChange={(e) => handleTechChange(index, e)} className="w-1/2 bg-slate-50 rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-blue-100" placeholder="Tech" />
            </div>
          ))}
          <button onClick={addTechRow} className="text-xs font-bold text-blue-600 mt-2 hover:underline">+ ADD ROW</button>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Commercial</h2>
          {quam.quamStack.map((item, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input name="Perticular" value={item.Perticular} onChange={(e) => handleComChange(index, e)} className="w-1/2 bg-slate-50 rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-blue-100" placeholder="Item" />
              <input name="Amount" value={item.Amount} onChange={(e) => handleComChange(index, e)} className="w-1/2 bg-slate-50 rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-blue-100" placeholder="Amount" />
            </div>
          ))}
          <button onClick={addQuamRow} className="text-xs font-bold text-blue-600 mt-2 hover:underline">+ ADD ROW</button>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 left-8 md:left-auto md:w-80">
        <button 
          onClick={generatePDF} 
          className="w-full bg-blue-600 hover:bg-blue-800 text-white font-black py-5 rounded-2xl shadow-2xl shadow-blue-400/50 transform transition-all active:scale-95 flex items-center justify-center gap-3"
        >
          GENERATE QUOTATION
        </button>
      </div>
    </main>
  </div>
);

};

export default Quotation;