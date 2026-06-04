import { Card } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { useTheme } from '../lib/ThemeProvider';

export function SettingsPage() {
  const { isDark, setTheme } = useTheme();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Card className="p-6 space-y-6">
        <h2 className="text-foreground text-xl font-semibold">Settings</h2>

        <section>
          <h3 className="text-foreground font-medium mb-3">Appearance</h3>
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
            <div>
              <p className="text-foreground">Dark mode</p>
              <p className="text-sm text-muted-foreground">Use dark theme across the app</p>
            </div>
            <Switch
              checked={isDark}
              onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
              aria-label="Toggle dark mode"
            />
          </div>
        </section>

        <Separator />

        <section>
          <h3 className="text-foreground font-medium mb-3">Notifications</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
              <span className="text-foreground">Connection requests</span>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
              <span className="text-foreground">Messages</span>
              <Switch defaultChecked />
            </div>
          </div>
        </section>

        <Separator />

        <section>
          <h3 className="text-foreground font-medium mb-3">Account</h3>
          <div className="space-y-3">
            <div>
              <Label>New password</Label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <Button
              style={{ backgroundColor: '#2e4556' }}
              className="text-white"
              onClick={() => toast.success('Password settings saved')}
            >
              Update password
            </Button>
          </div>
        </section>
      </Card>
    </div>
  );
}
