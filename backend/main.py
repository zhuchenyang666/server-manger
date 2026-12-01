from pathlib import Path
import platform
import sys


def verify_venv() -> int:
    """
    @brief 函数名称：verify_venv；函数功能：校验当前 Python 解释器是否运行于隔离的虚拟环境中并输出环境摘要。
    @return 0 表示虚拟环境校验通过；1 表示当前未运行在虚拟环境中。
    @date 修改日期：2026-12-02
    @author 修改人：pigzhu
    :return: int
    """
    in_venv = sys.prefix != sys.base_prefix
    project_root = Path(__file__).resolve().parent.parent
    try:
        exe_display = str(Path(sys.executable).resolve().relative_to(project_root))
    except ValueError:
        exe_display = Path(sys.executable).name

    print(f"Python   : {platform.python_version()} ({platform.system()} {platform.machine()})")
    print(f"Venv OK  : {in_venv}")
    print(f"Runtime  : {exe_display}")
    assert in_venv, "Expected interpreter inside uv virtual environment (.venv)"
    return 0


if __name__ == "__main__":
    raise SystemExit(verify_venv())
