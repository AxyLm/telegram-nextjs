'use client';

import { useState, useEffect } from 'react';
import { StringSession } from 'telegram/sessions';
import { TelegramClient } from 'telegram';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { Textarea } from './ui/textarea';
import { parseAsString, useQueryState } from "nuqs";

interface TelegramClientProps {
  apiId: number;
  apiHash: string;
}

const apiId = process.env.NEXT_PUBLIC_TELEGRAM_API_ID;
const apiHash = process.env.NEXT_PUBLIC_TELEGRAM_API_HASH!;

export default function TelegramClientComponent() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [phoneCode, setPhoneCode] = useState('');
  const [session, setSession] = useQueryState('session', parseAsString.withDefault(''));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [client, setClient] = useState<TelegramClient | null>(null);

  useEffect(() => {
    const sessionInstance = new StringSession(session);
    const telegramClient = new TelegramClient(sessionInstance, Number(apiId), apiHash || '', {
      connectionRetries: 5,
      floodSleepThreshold: 60,
      timeout: 30000,
      useWSS: true,
    });
    setClient(telegramClient);
  }, [apiId, apiHash, session]);

  const sendPhoneCode = useMutation({
    mutationFn: async () => {
      if (!client) return;
      await client.connect()
      await client.sendCode({
        apiId: Number(apiId),
        apiHash: apiHash,
      }, phoneNumber);
    },
    onSuccess: () => {
      setError(null);
    },
    onError: (error) => {
      console.error('Telegram client error:', error);
      setError(error.message || 'Unknown error occurred');
    },
  });

  const login = useMutation({
    mutationFn: async () => {
      if (!client) return;
      return await new Promise(async (resolve, reject) => {
        await client.start({
          phoneNumber: async () => phoneNumber,
          password: async () => password,
          phoneCode: async () => phoneCode,
          onError: (error) => {
            console.error('Telegram client error:', error);
            reject(error);
          },
        });
        resolve(true);
      });
    },
    onSuccess: () => {
      if (!session) {
        setSession(client?.session.save() || '');
      }
      setError(null);
    },
    onError: (error) => {
      console.error('Telegram client error:', error);
      setError(error.message || 'Unknown error occurred');
    },
  });

  const handleDisconnect = async () => {
    if (client) {
      try {
        await client.disconnect();
        setSession('');
        login.reset();
        setError(null);
      } catch (err) {
        console.error('Disconnect error:', err);
      }
    }
  };

  return (
    <div className="p-6 mt-4 rounded-md border max-w-md mx-auto">
      <h2 className="text-lg font-semibold mb-4">Telegram Client</h2>

      <div className="flex flex-col gap-4">
        {!login.isSuccess && <><div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <Input
            type="tel"
            value={phoneNumber}
            readOnly={sendPhoneCode.isSuccess}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="w-full"
            disabled={sendPhoneCode.isSuccess}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <Input
            type="password"
            readOnly={sendPhoneCode.isSuccess}
            placeholder="Two-factor authentication password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full"
            disabled={sendPhoneCode.isSuccess}
          />
        </div>
        <Button
          onClick={() => sendPhoneCode.mutateAsync()}
          disabled={sendPhoneCode.isPending || !phoneNumber || !password || sendPhoneCode.isSuccess}
          className="w-full px-0"
        >
          {sendPhoneCode.isPending && (
            <Loader2 className="mr-2 w-4 h-4 animate-spin" />
          )}
          <span>{sendPhoneCode.isSuccess ? 'Sended' : 'Send Code'}</span>
        </Button></>}

        {
          sendPhoneCode.isSuccess && !login.isSuccess && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">Code</label>
                <Input
                  type="text"
                  placeholder="Code"
                  value={phoneCode}
                  onChange={(e) => setPhoneCode(e.target.value)}
                  className="w-full"
                  disabled={isLoading}
                />
              </div>

              <Button
                onClick={() => login.mutateAsync()}
                disabled={login.isPending || !phoneCode}
                className="w-full px-0"
              >
                {login.isPending && (
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                )}
                <span>{login.isSuccess ? 'Login' : 'Login'}</span>
              </Button>
            </>
          )
        }

        <div >
          {login.isSuccess && (
            <Button
              onClick={handleDisconnect}
              disabled={isLoading}
              variant="outline"
              className="w-full"
            >
              <span>Disconnect</span>
            </Button>
          )}
        </div>

        {login.isSuccess && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-md">
            <p className="text-sm text-green-800">
              ✅ Successfully connected to Telegram
            </p>

            <p className="text-xs text-green-600 mt-1">
              Session:
            </p>
            <Textarea
              value={session}
              readOnly
              className="w-full"
            />
          </div>
        )}

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">
              ❌ Error: {error}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
