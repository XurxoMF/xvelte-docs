<script lang="ts">
  import { page } from "$app/state";
  import GitHubIcon from "@tabler/icons-svelte/icons/brand-github";
  import LanguageIcon from "@tabler/icons-svelte/icons/language";
  import MoonIcon from "@tabler/icons-svelte/icons/moon";
  import SunIcon from "@tabler/icons-svelte/icons/sun";
  import SystemIcon from "@tabler/icons-svelte/icons/device-desktop";
  import * as Button from "@xurxomf/xvelte/components/button";
  import * as ColorPicker from "@xurxomf/xvelte/components/color-picker";
  import * as DropdownMenu from "@xurxomf/xvelte/components/dropdown-menu";
  import * as Input from "@xurxomf/xvelte/components/input";
  import * as ScrollArea from "@xurxomf/xvelte/components/scroll-area";
  import * as Select from "@xurxomf/xvelte/components/select";
  import * as Sheet from "@xurxomf/xvelte/components/sheet";
  import * as Sidebar from "@xurxomf/xvelte/components/sidebar";
  import * as Slider from "@xurxomf/xvelte/components/slider";
  import * as ToggleGroup from "@xurxomf/xvelte/components/toggle-group";
  import * as Tooltip from "@xurxomf/xvelte/components/tooltip";
  import {
    DropdownIndicatorIcon,
    PreferencesIcon,
    ResetIcon,
    SelectionIndicatorIcon,
  } from "@xurxomf/xvelte/icons";
  import { LocalizationProvider } from "@xurxomf/xvelte/localization";
  import {
    ThemeManager,
    ThemeWatcher,
    themePresets,
    type ThemeTokenKey,
  } from "@xurxomf/xvelte/theme";
  import { m } from "#lib/paraglide/messages.js";
  import { getLocale, locales, localizeHref } from "#lib/paraglide/runtime.js";
  import type { LayoutProps } from "./$types";
  import "./layout.css";
  import Navigation from "./navigation.svelte";

  let { data, children }: LayoutProps = $props();

  const languageNames = { en: "English", es: "Español", gl: "Galego" } satisfies Record<
    (typeof locales)[number],
    string
  >;
  const locale = $derived(getLocale());
  const theme = new ThemeManager({
    presets: [...themePresets],
  });

  const modes = [
    { id: "system", label: m.theme_system, icon: SystemIcon },
    { id: "light", label: m.theme_light, icon: SunIcon },
    { id: "dark", label: m.theme_dark, icon: MoonIcon },
  ] as const;

  const themeOptions = $derived([
    ...theme.presets.map(({ id, name, color }) => ({
      value: id,
      label: typeof name === "function" ? name() : name,
      color,
    })),
    { value: "custom", label: m.theme_custom(), color: undefined },
  ]);
  const colorOptions = $derived(
    theme.tokens.map(({ token, name }) => ({ value: token, label: name() })),
  );
  let token = $state<ThemeTokenKey>("primary");
  const currentColor = $derived(theme.palette[token] ?? "");

  function resetCustomTheme() {
    theme.reset();
    theme.resetCustomSettings();
  }
</script>

<LocalizationProvider {locale} messages={m}>
  <ThemeWatcher manager={theme} />
  <Tooltip.Provider delayDuration={350}>
    <Sidebar.Provider open={data.sidebarOpen} style="--sidebar-width: 16.5rem;">
      <Sidebar.Root position="viewport">
        <Navigation />
      </Sidebar.Root>

      <Sidebar.Inset>
        <a
          href="#main-content"
          class="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-4"
        >
          {m.skip_to_content()}
        </a>

        <header
          class="sticky top-0 z-20 flex h-17 items-center justify-between gap-2 border-b bg-background/90 px-4 backdrop-blur-md sm:px-7"
        >
          <div class="flex min-w-0 items-center gap-2.5">
            <Sidebar.Trigger aria-label={m.xvelte_brisk_otter_turn()} />
            <span class="h-5 border-s" aria-hidden="true"></span>
            <a class="truncate text-sm font-medium hover:text-primary" href={localizeHref("/")}>
              {m.documentation()}
            </a>
          </div>
          <nav class="flex shrink-0 items-center gap-1" aria-label={m.documentation()}>
            <a
              class={Button.rootVariants({ variant: "ghost", size: "icon-sm" })}
              href="https://github.com/XurxoMF/xvelte-docs"
              aria-label={m.site_repository()}
              title={m.site_repository()}
            >
              <GitHubIcon aria-hidden="true" />
            </a>

            <DropdownMenu.Root>
              <DropdownMenu.Trigger
                class={Button.rootVariants({ variant: "ghost", size: "sm" })}
                aria-label={m.language()}
                title={m.language()}
              >
                <LanguageIcon aria-hidden="true" />
                <span class="hidden uppercase sm:inline">{locale}</span>
                <DropdownIndicatorIcon
                  class="hidden size-3 text-muted-foreground sm:inline"
                  aria-hidden="true"
                />
              </DropdownMenu.Trigger>
              <DropdownMenu.Content align="end" class="min-w-36">
                <DropdownMenu.Label>{m.language()}</DropdownMenu.Label>
                {#each locales as language (language)}
                  <DropdownMenu.Item>
                    {#snippet child({ props })}
                      <a
                        {...props}
                        href={localizeHref(page.url.pathname + page.url.search, {
                          locale: language,
                        })}
                        hreflang={language}
                        lang={language}
                        aria-current={language === locale ? "true" : undefined}
                        data-sveltekit-reload
                      >
                        <span class="flex-1">{languageNames[language]}</span>
                        {#if language === locale}<SelectionIndicatorIcon aria-hidden="true" />{/if}
                      </a>
                    {/snippet}
                  </DropdownMenu.Item>
                {/each}
              </DropdownMenu.Content>
            </DropdownMenu.Root>

            <Sheet.Root>
              <Sheet.Trigger>
                {#snippet child({ props })}
                  <Button.Root
                    {...props}
                    variant="outline"
                    size="sm"
                    aria-label={m.theme_title()}
                    title={m.theme_title()}
                  >
                    <PreferencesIcon aria-hidden="true" />
                    <span class="hidden lg:inline">{m.theme_title()}</span>
                  </Button.Root>
                {/snippet}
              </Sheet.Trigger>
              <Sheet.Content>
                <Sheet.Header>
                  <Sheet.Title>{m.theme_title()}</Sheet.Title>
                  <Sheet.Description>{m.theme_description()}</Sheet.Description>
                </Sheet.Header>

                <ScrollArea.Root type="auto">
                  <ScrollArea.Viewport>
                    <div class="space-y-6 px-4 pb-4">
                      <section class="space-y-2" aria-labelledby="theme-mode">
                        <h3 id="theme-mode" class="text-sm font-medium">{m.theme_mode()}</h3>
                        <ToggleGroup.Root
                          type="single"
                          variant="outline"
                          size="sm"
                          value={theme.mode}
                          onValueChange={(value) => {
                            const next = modes.find(({ id }) => id === value);
                            if (next) theme.setMode(next.id);
                          }}
                          role="radiogroup"
                          aria-labelledby="theme-mode"
                        >
                          {#each modes as { id, label, icon: Icon } (id)}
                            <ToggleGroup.Item value={id} title={label()}>
                              <Icon aria-hidden="true" />
                              <span class="sr-only sm:not-sr-only">{label()}</span>
                            </ToggleGroup.Item>
                          {/each}
                        </ToggleGroup.Root>
                      </section>

                      <section class="space-y-2" aria-labelledby="theme-palette">
                        <h3 id="theme-palette" class="text-sm font-medium">{m.theme_preset()}</h3>
                        <Select.Root
                          type="single"
                          items={themeOptions}
                          bind:value={() => theme.current, (value) => theme.setTheme(value)}
                        >
                          <Select.Trigger aria-labelledby="theme-palette">
                            <span
                              class="size-3 rounded-full border bg-primary"
                              style:background-color={themeOptions.find(
                                ({ value }) => value === theme.current,
                              )?.color}
                              aria-hidden="true"
                            ></span>
                            {themeOptions.find(({ value }) => value === theme.current)?.label}
                          </Select.Trigger>
                          <Select.Content>
                            {#each themeOptions as option (option.value)}
                              <Select.Item value={option.value} label={option.label}>
                                <span
                                  class="size-3 rounded-full border bg-primary"
                                  style:background-color={option.color}
                                  aria-hidden="true"
                                ></span>
                                {option.label}
                              </Select.Item>
                            {/each}
                          </Select.Content>
                        </Select.Root>
                      </section>

                      {#if theme.current === "custom"}
                        <section class="space-y-3 border-t pt-5" aria-labelledby="theme-color">
                          <h3 id="theme-color" class="text-sm font-medium">{m.theme_color()}</h3>
                          <Select.Root
                            type="single"
                            items={colorOptions}
                            bind:value={
                              () => token,
                              (value) => {
                                const selected = theme.tokens.find(({ token }) => token === value);
                                if (selected) token = selected.token;
                              }
                            }
                          >
                            <Select.Trigger aria-labelledby="theme-color">
                              {colorOptions.find(({ value }) => value === token)?.label}
                            </Select.Trigger>
                            <Select.Content class="max-h-60">
                              {#each colorOptions as option (option.value)}
                                <Select.Item value={option.value} label={option.label}>
                                  {option.label}
                                </Select.Item>
                              {/each}
                            </Select.Content>
                          </Select.Root>
                          <ScrollArea.Root type="auto">
                            <ScrollArea.Viewport>
                              {#key token}
                                <ColorPicker.Root
                                  allowOpacity
                                  defaultFormat="oklch"
                                  formats={["oklch"]}
                                  bind:value={
                                    () => currentColor, (value) => theme.setColor(token, value)
                                  }
                                >
                                  {#snippet children(color)}
                                    <ColorPicker.Gradient />
                                    <div class="flex items-center gap-2">
                                      <ColorPicker.Preview />
                                      <div class="grid flex-1 gap-2">
                                        <ColorPicker.ColorSlider />
                                        <ColorPicker.OpacitySlider />
                                      </div>
                                    </div>
                                    <div class="flex items-center gap-2">
                                      <Input.Root
                                        aria-label={m.xvelte_misty_crane_value()}
                                        bind:value={color.value}
                                        onblur={() => color.commitValue()}
                                      />
                                      <Button.Root
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label={m.theme_reset_color()}
                                        title={m.theme_reset_color()}
                                        onclick={() =>
                                          theme.reset({ token, mode: theme.resolvedMode })}
                                      >
                                        <ResetIcon aria-hidden="true" />
                                      </Button.Root>
                                    </div>
                                  {/snippet}
                                </ColorPicker.Root>
                              {/key}
                            </ScrollArea.Viewport>
                            <ScrollArea.ScrollbarHorizontal />
                          </ScrollArea.Root>
                        </section>
                        <div class="space-y-2">
                          <div class="flex justify-between gap-2 text-sm">
                            <span class="font-medium">{m.theme_radius()}</span>
                            <span class="text-muted-foreground tabular-nums">
                              {theme.customSettings.radius ?? 0.45} rem
                            </span>
                          </div>
                          <Slider.Root
                            type="single"
                            min={0}
                            max={1.5}
                            step={0.05}
                            thumbLabel={m.theme_radius()}
                            bind:value={
                              () => theme.customSettings.radius ?? 0.45,
                              (radius) => theme.setCustomSettings({ radius })
                            }
                          />
                        </div>
                        <div class="space-y-2">
                          <div class="flex justify-between gap-2 text-sm">
                            <span class="font-medium">{m.theme_scale()}</span>
                            <span class="text-muted-foreground tabular-nums">
                              {theme.customSettings.interfaceScale ?? 100}%
                            </span>
                          </div>
                          <Slider.Root
                            type="single"
                            min={50}
                            max={200}
                            step={5}
                            thumbLabel={m.theme_scale()}
                            bind:value={
                              () => theme.customSettings.interfaceScale ?? 100,
                              (interfaceScale) => theme.setCustomSettings({ interfaceScale })
                            }
                          />
                        </div>
                        <Button.Root variant="outline" size="sm" onclick={resetCustomTheme}>
                          <ResetIcon data-icon="inline-start" aria-hidden="true" />
                          {m.theme_reset_all()}
                        </Button.Root>
                      {/if}
                    </div>
                  </ScrollArea.Viewport>
                  <ScrollArea.ScrollbarVertical />
                </ScrollArea.Root>
              </Sheet.Content>
            </Sheet.Root>
          </nav>
        </header>

        <div
          id="main-content"
          tabindex="-1"
          class="mx-auto w-full max-w-6xl px-4 py-7 focus:outline-none sm:px-7 sm:py-10 lg:px-11"
        >
          {@render children()}
        </div>
      </Sidebar.Inset>
    </Sidebar.Provider>
  </Tooltip.Provider>
</LocalizationProvider>
