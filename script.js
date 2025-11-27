document.addEventListener('DOMContentLoaded', function() {
    const apologyBtn = document.getElementById('apologyBtn');
    const promiseBox = document.getElementById('promiseBox');
    const responseSection = document.getElementById('responseSection');
    const YesBtn = document.getElementById('YesBtn');
    const NoBtn = document.getElementById('NoBtn');
    const finalMessageDiv = document.getElementById('finalMessage');
    const finalMessageText = finalMessageDiv.querySelector('.final-text');
    const container = document.querySelector('.container');

    // 1. Show Promise Box and Response Section
    apologyBtn.addEventListener('click', function() {
        promiseBox.classList.remove('hidden');
        
        // Change button text and style
        this.textContent = 'Maan Gayin? Ab Faisla Karen...';
        this.style.backgroundColor = '#6a1b9a'; // Purple
        this.style.animation = 'none'; // Stop the bouncing
        this.disabled = true;

        // Show the 'Yes/No' question after a short delay
        setTimeout(() => {
            responseSection.classList.remove('hidden');
            responseSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 500);
    });

    // 2. The playful, hard-to-catch 'Nahin' button
    NoBtn.addEventListener('mouseover', function(e) {
        // Only make it hard to click once the question is visible
        if (!responseSection.classList.contains('hidden')) {
            const containerRect = container.getBoundingClientRect();
            const btnRect = this.getBoundingClientRect();
            
            // Calculate random new positions within a certain range
            const newX = Math.random() * (containerRect.width - btnRect.width * 2) + btnRect.width / 2;
            const newY = Math.random() * (containerRect.height - btnRect.height * 2) + btnRect.height / 2;
            
            // Apply the transformation relative to its current position
            this.style.position = 'absolute';
            this.style.left = `${newX}px`;
            this.style.top = `${newY}px`;
            this.style.transition = 'all 0.1s ease-out'; // Fast transition
            
            // Change the message slightly to encourage 'Yes'
            responseSection.querySelector('p').textContent = 'Pyaar se boliye... Kya aap mujhe maaf karogi?';
        }
    });

    // Reset NoBtn style on mouseout (important for subsequent clicks/hovers)
    NoBtn.addEventListener('mouseout', function() {
        this.style.transition = 'all 0.5s ease-out';
    });


    // 3. Handle 'Yes' Acceptance
    YesBtn.addEventListener('click', function() {
        responseSection.classList.add('hidden');
        finalMessageText.textContent = 'Thank You So Much Didi! Aap Sach Mein Great Ho! Love You! ❤️';
        finalMessageDiv.style.backgroundColor = '#c8e6c9'; // Light Green Success
        finalMessageDiv.style.border = '2px solid #4CAF50';
        finalMessageDiv.classList.remove('hidden');
        
        // Hide 'Nahin' button interaction
        NoBtn.style.position = 'static'; 
        
        finalMessageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // 4. Handle 'No' response (if they manage to click it)
    NoBtn.addEventListener('click', function() {
        responseSection.classList.add('hidden');
        finalMessageText.textContent = 'Aww... Ek aur chance, please? Main wait karunga... 🥺';
        finalMessageDiv.style.backgroundColor = '#ffe0b2'; // Orange Warning
        finalMessageDiv.style.border = '2px solid #ff9800';
        finalMessageDiv.classList.remove('hidden');
        
        // Hide 'Nahin' button interaction
        NoBtn.style.position = 'static'; 
        
        finalMessageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
});