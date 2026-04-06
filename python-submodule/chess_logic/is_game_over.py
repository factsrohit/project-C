
from .get_game_status import get_game_status
def is_game_over(game):
    status = get_game_status(game)
    if not(status=='playing'):
        return True
    return False
