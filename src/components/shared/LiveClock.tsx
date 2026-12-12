'use client';

import { useEffect, useState } from 'react';
import { Cloud, CloudLightning, CloudRain, CloudSnow, Haze, MapPin, Moon, Sun } from 'lucide-react';
import { personalConfig } from '@/data/personal';

interface WeatherData {
  temperature: number;
  weathercode: number;
  is_day: number;
}

function WeatherIcon({ weathercode, isDay }: { weathercode: number; isDay: number }) {
  if (weathercode === 0) {
    return isDay === 1 ? (
      <Sun className="h-4 w-4 text-primary" aria-hidden="true" />
    ) : (
      <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
    );
  }
  if (weathercode >= 1 && weathercode <= 3) {
    return <Cloud className="h-4 w-4 text-primary" aria-hidden="true" />;
  }
  if ((weathercode >= 51 && weathercode <= 67) || (weathercode >= 80 && weathercode <= 82)) {
    return <CloudRain className="h-4 w-4 text-primary" aria-hidden="true" />;
  }
  if (weathercode >= 71 && weathercode <= 77) {
    return <CloudSnow className="h-4 w-4 text-primary" aria-hidden="true" />;
  }
  if (weathercode >= 95 && weathercode <= 99) {
    return <CloudLightning className="h-4 w-4 text-primary" aria-hidden="true" />;
  }
  return <Haze className="h-4 w-4 text-primary" aria-hidden="true" />;
}

function getWeatherLabel(weathercode: number, isDay: number): string {
  if (weathercode === 0) return isDay === 1 ? 'Clear sky' : 'Clear night';
  if (weathercode >= 1 && weathercode <= 3) return 'Cloudy';
  if ((weathercode >= 51 && weathercode <= 67) || (weathercode >= 80 && weathercode <= 82)) return 'Rain';
  if (weathercode >= 71 && weathercode <= 77) return 'Snow';
  if (weathercode >= 95 && weathercode <= 99) return 'Thunderstorm';
  return 'Haze';
}

export const LiveTime = ({ compact = false }: { compact?: boolean }) => {
  const [mounted, setMounted] = useState(false);
  const [timeText, setTimeText] = useState('');
  const [dateText, setDateText] = useState('');

  useEffect(() => {
    setMounted(true);

    const updateClock = () => {
      const now = new Date();
      const timeFormatter = new Intl.DateTimeFormat('en-IN', {
        timeZone: personalConfig.location.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: compact ? undefined : '2-digit',
        hour12: false,
      });

      const dateFormatter = new Intl.DateTimeFormat('en-IN', {
        timeZone: personalConfig.location.timezone,
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

      setTimeText(timeFormatter.format(now));
      setDateText(dateFormatter.format(now));
    };

    updateClock();
    const timerId = setInterval(updateClock, 1000);
    return () => clearInterval(timerId);
  }, [compact]);

  if (!mounted || !timeText) {
    return (
      <span
        className="inline-block h-4 w-16 animate-pulse rounded bg-muted align-middle"
        aria-hidden="true"
      />
    );
  }

  if (compact) {
    return (
      <span className="font-mono text-xs tabular-nums text-foreground" aria-label={`Ahmedabad local time ${timeText} IST`}>
        {timeText} IST
      </span>
    );
  }

  return (
    <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
      <span className="font-medium text-foreground">{timeText} IST</span>
      <span className="text-muted-foreground" aria-hidden="true">
        ·
      </span>
      <span className="text-muted-foreground">{dateText}</span>
    </div>
  );
};

export const LiveWeather = ({ compact = false }: { compact?: boolean }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchWeather = async () => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${personalConfig.location.latitude}&longitude=${personalConfig.location.longitude}&current_weather=true`;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error('Weather API error');
        const data = await response.json();
        if (active && data?.current_weather) {
          setWeather({
            temperature: data.current_weather.temperature,
            weathercode: data.current_weather.weathercode,
            is_day: data.current_weather.is_day,
          });
          setFailed(false);
        }
      } catch {
        if (active) setFailed(true);
      } finally {
        clearTimeout(timeout);
      }
    };

    fetchWeather();
    const timerId = setInterval(fetchWeather, 15 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(timerId);
    };
  }, []);

  if (failed && !weather) {
    return (
      <span className="font-mono text-xs text-muted-foreground">
        {compact ? 'IN' : 'Weather unavailable'}
      </span>
    );
  }

  if (!weather) {
    return (
      <span
        className="inline-block h-4 w-12 animate-pulse rounded bg-muted align-middle"
        aria-hidden="true"
      />
    );
  }

  const tempRounded = Math.round(weather.temperature);
  const condition = getWeatherLabel(weather.weathercode, weather.is_day);

  return (
    <div
      className="flex items-center gap-1.5 font-mono text-xs text-foreground"
      title={`Ahmedabad weather: ${tempRounded}°C, ${condition}`}
    >
      <WeatherIcon weathercode={weather.weathercode} isDay={weather.is_day} />
      <span className="tabular-nums font-medium">{tempRounded}°C</span>
      {!compact && <span className="hidden sm:inline text-muted-foreground">({condition})</span>}
    </div>
  );
};

export const AhmedabadTelemetryStrip = () => {
  return (
    <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-md border border-border bg-card px-3.5 py-2 text-xs">
      <div className="flex items-center gap-1.5 font-mono text-muted-foreground">
        <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span>{personalConfig.location.headerLabel}</span>
      </div>
      <span className="hidden sm:inline h-3.5 w-px bg-border" aria-hidden="true" />
      <LiveTime />
      <span className="hidden sm:inline h-3.5 w-px bg-border" aria-hidden="true" />
      <LiveWeather />
    </div>
  );
};
