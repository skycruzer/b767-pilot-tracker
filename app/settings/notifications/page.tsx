'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import Link from 'next/link'
import { ArrowLeft, Save, Bell, Mail, Send, AlertCircle } from 'lucide-react'

export default function NotificationsPage() {
  const [isLoading, setIsLoading] = React.useState(false)
  const [settings, setSettings] = React.useState({
    emailEnabled: true,
    recipientEmails: 'ops@airline.com\ntraining@airline.com',
    notifyOnExpiry: true,
    notifyOnWarning: true,
    notifyOnCritical: true,
    notifyOnNewPilot: false,
    notifyOnStatusChange: true,
    dailyDigest: true,
    digestTime: '08:00',
    weeklyReport: true,
    reportDay: 'monday',
    expiryAdvanceNotice: [90, 60, 30, 14, 7, 1]
  })

  const handleSave = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Notification settings updated')
    } catch (error) {
      toast.error('Failed to update settings')
    } finally {
      setIsLoading(false)
    }
  }

  const handleTestEmail = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Test email sent successfully')
    } catch (error) {
      toast.error('Failed to send test email')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/settings">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">Notification Settings</h1>
          <p className="text-muted-foreground">
            Configure email alerts and notification preferences
          </p>
        </div>
        <Button onClick={handleSave} disabled={isLoading}>
          <Save className="mr-2 h-4 w-4" />
          {isLoading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      {/* General Settings */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              General Settings
            </div>
          </CardTitle>
          <CardDescription>
            Enable or disable email notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="email-enabled">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Master switch for all email notifications
              </p>
            </div>
            <Switch
              id="email-enabled"
              checked={settings.emailEnabled}
              onCheckedChange={(checked) => 
                setSettings(prev => ({ ...prev, emailEnabled: checked }))
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Recipients */}
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Recipients
            </div>
          </CardTitle>
          <CardDescription>
            Email addresses to receive notifications (one per line)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="recipients">Email Addresses</Label>
            <Textarea
              id="recipients"
              value={settings.recipientEmails}
              onChange={(e) => 
                setSettings(prev => ({ ...prev, recipientEmails: e.target.value }))
              }
              placeholder="email1@example.com\nemail2@example.com"
              rows={4}
              disabled={!settings.emailEnabled}
            />
            <p className="text-sm text-muted-foreground">
              Enter one email address per line
            </p>
          </div>
          <Button 
            variant="outline" 
            onClick={handleTestEmail}
            disabled={!settings.emailEnabled}
          >
            <Send className="mr-2 h-4 w-4" />
            Send Test Email
          </Button>
        </CardContent>
      </Card>

      {/* Notification Types */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Types</CardTitle>
          <CardDescription>
            Choose which events trigger email notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="notify-expiry">Check Expiries</Label>
                <p className="text-sm text-muted-foreground">
                  Alert when certifications expire
                </p>
              </div>
              <Switch
                id="notify-expiry"
                checked={settings.notifyOnExpiry}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, notifyOnExpiry: checked }))
                }
                disabled={!settings.emailEnabled}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="notify-warning">Warning Threshold</Label>
                <p className="text-sm text-muted-foreground">
                  Alert when entering warning period (60 days)
                </p>
              </div>
              <Switch
                id="notify-warning"
                checked={settings.notifyOnWarning}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, notifyOnWarning: checked }))
                }
                disabled={!settings.emailEnabled}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="notify-critical">Critical Threshold</Label>
                <p className="text-sm text-muted-foreground">
                  Alert when entering critical period (14 days)
                </p>
              </div>
              <Switch
                id="notify-critical"
                checked={settings.notifyOnCritical}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, notifyOnCritical: checked }))
                }
                disabled={!settings.emailEnabled}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="notify-status">Pilot Status Changes</Label>
                <p className="text-sm text-muted-foreground">
                  Alert when pilot status changes (active/inactive)
                </p>
              </div>
              <Switch
                id="notify-status"
                checked={settings.notifyOnStatusChange}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, notifyOnStatusChange: checked }))
                }
                disabled={!settings.emailEnabled}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Scheduled Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Scheduled Reports</CardTitle>
          <CardDescription>
            Configure automatic summary reports
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="daily-digest">Daily Digest</Label>
                <p className="text-sm text-muted-foreground">
                  Summary of expiring checks and compliance status
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  type="time"
                  value={settings.digestTime}
                  onChange={(e) => 
                    setSettings(prev => ({ ...prev, digestTime: e.target.value }))
                  }
                  className="w-24"
                  disabled={!settings.emailEnabled || !settings.dailyDigest}
                />
                <Switch
                  id="daily-digest"
                  checked={settings.dailyDigest}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({ ...prev, dailyDigest: checked }))
                  }
                  disabled={!settings.emailEnabled}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="weekly-report">Weekly Report</Label>
                <p className="text-sm text-muted-foreground">
                  Comprehensive compliance and fleet status report
                </p>
              </div>
              <Switch
                id="weekly-report"
                checked={settings.weeklyReport}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, weeklyReport: checked }))
                }
                disabled={!settings.emailEnabled}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Advance Notice Periods */}
      <Card>
        <CardHeader>
          <CardTitle>Advance Notice Periods</CardTitle>
          <CardDescription>
            Days before expiry to send notifications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {settings.expiryAdvanceNotice.map((days) => (
              <Badge key={days} variant="secondary" className="px-3 py-1">
                {days} {days === 1 ? 'day' : 'days'}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Notifications will be sent at each of these intervals before expiry
          </p>
        </CardContent>
      </Card>

      {/* Alert Preview */}
      <Card className="border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            Current Alert Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Expired Checks:</span>
              <Badge variant="destructive">3</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Critical (≤14 days):</span>
              <Badge className="bg-red-500">7</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Warning (≤60 days):</span>
              <Badge className="bg-yellow-500">15</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Next notification:</span>
              <span className="font-medium">Tomorrow at {settings.digestTime}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}