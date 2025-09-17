export default async function handler(req, res) {
  const { lucidlinkPath } = req.query;
  
  // Validate path exists
  if (!lucidlinkPath || lucidlinkPath.trim() === '') {
    return res.status(400).json({ 
      error: 'No LucidLink path provided',
      received: lucidlinkPath
    });
  }
  
  try {
    // Clean up the path
    const cleanPath = decodeURIComponent(lucidlinkPath.trim());
    
    // TODO: Replace with your actual LucidLink download URL format
    // This is a placeholder - you'll need to adjust based on your LucidLink setup
    const downloadUrl = `https://your-lucidlink-domain.com/files/${encodeURIComponent(cleanPath)}`;
    
    // Log for debugging (visible in Vercel logs)
    console.log(`Download request: "${cleanPath}" -> ${downloadUrl}`);
    
    // For now, let's return the info so we can test
    // Later we'll change this to res.redirect(302, downloadUrl);
    res.status(200).json({
      message: 'Download API working!',
      receivedPath: cleanPath,
      wouldRedirectTo: downloadUrl
    });
    
  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({ 
      error: 'Failed to process download request',
      details: error.message,
      receivedPath: lucidlinkPath
    });
  }
}
