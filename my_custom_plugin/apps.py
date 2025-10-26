"""Django config for the MyCustomPlugin plugin."""

from django.apps import AppConfig

class MyCustomPluginConfig(AppConfig):
    """Config class for the MyCustomPlugin plugin."""

    name = 'my_custom_plugin'

    def ready(self):
        """This function is called whenever the MyCustomPlugin plugin is loaded."""
        ...
