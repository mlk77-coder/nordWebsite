import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

interface ExchangeRateResponse {
  result: string;
  base_code: string;
  conversion_rates: {
    [key: string]: number;
  };
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { 
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }

  try {
    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    console.log('Fetching current exchange rates for NOK...')
    
    // Fetch current exchange rates from exchangerate-api.com with provided API key
    // Using NOK as base currency to get rates to other currencies
    const response = await fetch('https://v6.exchangerate-api.com/v6/782a4ba3b53d5976650bd199/latest/NOK')
    
    if (!response.ok) {
      throw new Error(`Exchange rate API error: ${response.status}`)
    }

    const data: ExchangeRateResponse = await response.json()
    
    if (data.result === 'error' || !data.conversion_rates) {
      throw new Error('Invalid response from exchange rate API')
    }

    console.log('Exchange rates fetched successfully:', data)

    // Extract the rates we need
    const rates = {
      usd: data.conversion_rates.USD || 0,
      eur: data.conversion_rates.EUR || 0,
      aed: data.conversion_rates.AED || 0,
      sek: data.conversion_rates.SEK || 0,
      dkk: data.conversion_rates.DKK || 0,
    }

    console.log('Updating exchange rates in database:', rates)

    // Update each exchange rate in the settings table
    const updatePromises = Object.entries(rates).map(async ([currency, rate]) => {
      const key = `exchange_rate_nok_${currency}`
      const { error } = await supabase
        .from('settings')
        .upsert({
          key,
          value: rate,
          description: `Exchange rate from NOK to ${currency.toUpperCase()}`,
        }, {
          onConflict: 'key'
        })

      if (error) {
        console.error(`Error updating ${key}:`, error)
        throw error
      }
    })

    await Promise.all(updatePromises)

    console.log('All exchange rates updated successfully')

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Exchange rates updated successfully',
        rates: rates,
        timestamp: new Date().toISOString()
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )

  } catch (error) {
    console.error('Error updating exchange rates:', error)
    
    return new Response(
      JSON.stringify({ 
        error: 'Failed to update exchange rates',
        details: error.message,
        timestamp: new Date().toISOString()
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )
  }
})