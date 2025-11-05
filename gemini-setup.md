# Gemini API Setup Guide

## Getting Your API Key

1. **Visit Google AI Studio**: Go to [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)

2. **Sign in with Google**: Use your Google account to access the AI Studio

3. **Create API Key**: Click "Create API Key" and select your project

4. **Copy the Key**: Save your API key securely

## Configuring the Dashboard

1. **Open the Dashboard**: Edit `live-dashboard.html`

2. **Find the API Key Line**: Look for this line:
   ```javascript
   const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
   ```

3. **Replace with Your Key**: Replace `YOUR_GEMINI_API_KEY_HERE` with your actual API key:
   ```javascript
   const GEMINI_API_KEY = 'your-actual-api-key-here';
   ```

## Security Notes

- **Never commit API keys to public repositories**
- **Use environment variables in production**
- **Consider implementing server-side API calls for better security**

## Testing the Integration

1. **Open the Dashboard**: Load `live-dashboard.html` in your browser
2. **Click "Generate New Insights"**: The AI will analyze your dashboard data
3. **Wait for Results**: Gemini will provide 3 actionable insights based on your metrics

## API Limits

- **Free Tier**: 15 requests per minute
- **Paid Tier**: Higher limits available
- **Rate Limiting**: Built-in error handling for rate limits

## Troubleshooting

### API Key Error
- Ensure your API key is correctly copied
- Check for extra spaces or characters
- Verify the key is active in Google AI Studio

### Network Errors
- Check your internet connection
- Verify CORS settings if hosting locally
- Ensure the API endpoint is accessible

### Response Parsing Errors
- The system includes fallback insights if parsing fails
- Check browser console for detailed error messages

## Example Usage

Once configured, the dashboard will:
1. **Collect Real Data**: Gather current metrics, charts, and page performance
2. **Send to Gemini**: Analyze the data using AI
3. **Generate Insights**: Return 3 actionable recommendations
4. **Display Results**: Show insights with confidence scores and actions

## Advanced Configuration

For production use, consider:
- **Server-side API calls** to hide API keys
- **Caching responses** to reduce API usage
- **Custom prompts** for specific business needs
- **Rate limiting** to stay within API quotas

