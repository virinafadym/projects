
function goBack() {
   
    if (document.referrer) {
        window.location.href = document.referrer;
    } else {
        window.location.href = "index.html";
    }
}
const links = {
    // Software Engineering
    'software_year1_sem1': 'YOUR_LINK_HERE',
    'software_year1_sem2': 'YOUR_LINK_HERE',
    'software_year2_sem1': 'https://drive.google.com/drive/folders/1WctF1cBOkuxGOwRBmeZxI3ZpN6J1jVnk?usp=sharing',
    'software_year2_sem2': 'YOUR_LINK_HERE',
    'software_year3_sem1': 'YOUR_LINK_HERE',
    'software_year3_sem2': 'YOUR_LINK_HERE',
    'software_year4_sem1': 'YOUR_LINK_HERE',
    'software_year4_sem2': 'YOUR_LINK_HERE',
    
    // AI Engineering
    'ai_year1_sem1': 'YOUR_LINK_HERE',
    'ai_year1_sem2': 'YOUR_LINK_HERE',
    'ai_year2_sem1': 'YOUR_LINK_HERE',
    'ai_year2_sem2': 'YOUR_LINK_HERE',
    'ai_year3_sem1': 'YOUR_LINK_HERE',
    'ai_year3_sem2': 'YOUR_LINK_HERE',
    'ai_year4_sem1': 'YOUR_LINK_HERE',
    'ai_year4_sem2': 'YOUR_LINK_HERE',
    
    // General
    'general_year1_sem1': 'YOUR_LINK_HERE',
    'general_year1_sem2': 'YOUR_LINK_HERE',
    'general_year2_sem1': 'YOUR_LINK_HERE',
    'general_year2_sem2': 'YOUR_LINK_HERE',
    'general_year3_sem1': 'YOUR_LINK_HERE',
    'general_year3_sem2': 'YOUR_LINK_HERE',
    'general_year4_sem1': 'YOUR_LINK_HERE',
    'general_year4_sem2': 'YOUR_LINK_HERE'
};


document.addEventListener('DOMContentLoaded', function() {
    console.log('Study Resources Hub loaded successfully');
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Backspace' || event.key === 'Escape') {
            goBack();
        }
    });
    
    // document.querySelector('.software .year-card:nth-child(1) .semester-btn:nth-child(1)').href = links.software_year1_sem1;
});